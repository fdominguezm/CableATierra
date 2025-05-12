import { Send } from "@mui/icons-material";
import { Box, IconButton, InputAdornment, TextField, Typography } from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import CatBoxOutlined from "src/components/design/CatBoxOutlined";
import CatButton from "src/components/design/CatButton";
import CatUser from "src/components/design/CatUser";
import ErrorComponent from "src/components/ErrorComponent";
import LoadingComponent from "src/components/LoadingComponent";
import { useAuth } from "src/contexts/AuthContext";
import PostComment from "src/models/PostComment";
import { usePostService } from "src/services/usePostService";
import { formatDistanceToNow, Locale } from "date-fns";
import { enUS, es } from "date-fns/locale";

// Map i18next language codes to date-fns locales
const localeMap: Record<string, Locale> = {
    en: enUS,
    es: es,
    // add more as needed
};

interface PostChatProps {
    postId: number
}

export default function PostChat({ postId }: PostChatProps) {

    const { user } = useAuth();

    const [value, setValue] = useState('');
    const postService = usePostService();

    const [comments, setComments] = useState<PostComment[]>([]);
    const [page, setPage] = useState(1);

    const { i18n, t } = useTranslation();
    const currentLocale = localeMap[i18n.language] ?? enUS;

    const commentMutation = useMutation({
        mutationFn: async (content: string) => {
            if (content && content.trim() !== "") {
                // setValue("")
                // const response = await postService.createPostComment(postId, content);
                // comments.unshift(response);
                return await postService.createPostComment(postId, content);
            }
        },
        onMutate: async (content: string) => {
            setValue("");
            const tempComment: PostComment = {
                id: Math.random(),
                postId: postId,
                user: user,
                content: content,
                timestamp: new Date(Date.now())
            } as PostComment;

            comments.unshift(tempComment);
            return { tempComment };
        },
        onSuccess: (data, _variables, context) => {
            if (data) {
                setComments((prev) =>
                    prev.map((comment) =>
                        comment === context?.tempComment ? data : comment
                    )
                );
            } else {
                setComments((prev) =>
                    prev.filter((comment) => comment !== context?.tempComment)
                );
            }
        },
        onError: (_error, _variables, context) => {
            setComments((prev) =>
                prev.filter((comment) => comment !== context?.tempComment)
            );
        },
    })

    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await postService.getPostComments(postId, page);
            if (response.content.length != 0) {
                if (comments.length != 0 && comments[0].postId != response.content[0].postId) {
                    setComments(response.content)
                } else {
                    const aux = response.content.filter(element => !comments.some((comment) => element.id === comment.id))
                    setComments(comments.concat(aux));
                }
            } else {
                setComments([])
            }
            return response.totalPages;
        },
        queryKey: ["posts", "comments", postId, page],
        enabled: !!postId
    })

    return (
        <CatBoxOutlined
            display="flex"
            width="100%"
            height='100%'
            flexDirection='column'
            overflow='hidden'
            p={1}
        >
            <Box
                sx={{ overflowY: "auto", flexGrow: 1, pb: 1 }}
            >
                {comments.length == 0 &&
                    <Box
                        height='100%'
                        alignContent='center'
                        p={1}>
                        <Typography justifySelf='center'>
                            {t('post.view.comments.empty')}
                        </Typography>
                    </Box>
                }
                {comments.map((value) => (
                    <CatBoxOutlined key={value.id} p={2} m={2}>
                        <CatUser size="small" name={value.user.name} src={value.user.profilePicture} />
                        <Typography variant="caption">
                            {formatDistanceToNow(new Date(value.timestamp), {
                                addSuffix: true,
                                locale: currentLocale,
                            })}
                        </Typography>
                        <Typography>{value.content}</Typography>

                    </CatBoxOutlined>
                ))}
                {!isLoading && !isError && page < (data ?? 1) &&
                    <Box
                        width="100%"
                        display='flex'
                        justifyContent='center'
                    >
                        <CatButton
                            onClick={() => setPage(page + 1)}
                        >
                            {t('post.view.comments.load')}
                        </CatButton>
                    </Box>
                }
                {isLoading && <LoadingComponent message={t("loading")} />}
                {isError && <ErrorComponent />}
            </Box>

            <TextField
                fullWidth
                placeholder={t('post.view.comments.comment')}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && commentMutation.mutate(value)}
                style={{ backgroundColor: "#f5f5f5", borderRadius: 20 }}
                slotProps={{
                    input: {
                        endAdornment:
                            <InputAdornment position="end">
                                <IconButton
                                    color="primary"
                                    onClick={() => commentMutation.mutate(value)}
                                    disabled={!/\S/.test(value)}
                                >
                                    <Send />
                                </IconButton>
                            </InputAdornment>
                    },
                }}
            />
        </CatBoxOutlined>
    )
}
