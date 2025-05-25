import React, { useEffect, useState } from "react";
import { Box, Chip, Typography, CircularProgress, Pagination } from "@mui/material";
import Tag from "src/models/Tag";
import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useProjectService } from "src/services/useProjectService";
import { useAuth } from "src/contexts/AuthContext";
import LoadingComponent from "src/components/LoadingComponent";
import ErrorComponent from "src/components/ErrorComponent";
import { useTranslation } from "react-i18next";
import { useUserService } from "src/services/useUserService";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CatButton from "src/components/design/CatButton";




export default function UserTagSelector() {
    const [tags, setTags] = useState<Tag[]>([]);
    const [selectedTagsIds, setSelectedTagsIds] = useState<number[]>([]);
    const projectService = useProjectService();
    const userService = useUserService();
    const { user } = useAuth();
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();


    const getLabel = (tag: Tag) => i18n.language.startsWith("es") ? tag.tagEs : tag.tagEn;
    const [tagsPage, setTagsPage] = useState(1);
    const tagsPageSize = 73
    const [tagsTotalPages, setTagsTotalPages] = useState(1);


    const { data: tagsData, isLoading: isTagsLoading, isError: isTagsError } = useQuery({
        queryFn: async () => {
            const response = await projectService.getAllTags(tagsPage, tagsPageSize);
            setTags(response.content);
            setTagsTotalPages(response.totalPages);
            return response;
        },
        queryKey: ["tags", user!.id, tagsPage],
        enabled: !!user,
    });

    const uploadUserTagsMutation = useMutation({
        mutationFn: async () => {
            const response = await userService.saveUserTags(user!.id,
                selectedTagsIds
            )
        }
    })

    const handleToggle = (tagId: number) => {
        if (selectedTagsIds.includes(tagId)) {
            setSelectedTagsIds((prev) => prev.filter((id) => id !== tagId));
            return;
        }
        setSelectedTagsIds((prev) =>
            prev.includes(tagId) ? prev : [...prev, tagId]
        );
    };

    const handleSave = async () => {
        try {
            uploadUserTagsMutation.mutate();
            queryClient.invalidateQueries({ queryKey: ["userTags", user!.id] });
            navigate("/")
        } catch (err) {
            console.error("Error uploading user tags", err);
        }
    };


    if (isTagsLoading) {
        return <LoadingComponent message={t("loading")} />;
    }

    if (isTagsError) {
        return <ErrorComponent message={t("error")} goBackTo={"/"} />;
    }

return (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="100vh"
    overflow="hidden"
    px={2} // padding horizontal
  >
    <Box maxWidth="1000px" width="100%">
      <Typography variant="h4" fontWeight="bold" mb={10} textAlign="center">
        {t("common.tags-title")}
      </Typography>
      <Box display="flex" flexWrap="wrap" gap={1} justifyContent="center">
        {tags.map((tag) => (
          <Chip
            key={tag.id}
            label={getLabel(tag)}
            clickable
            color={selectedTagsIds.includes(tag.id) ? "primary" : "default"}
            variant={selectedTagsIds.includes(tag.id) ? "filled" : "outlined"}
            onClick={() => handleToggle(tag.id)}
          />
        ))}
      </Box>

      <Box display="flex" justifyContent="center" mt={3}>
        <CatButton disabled={selectedTagsIds.length == 0} onClick={handleSave}>
          {t("common.save")}
        </CatButton>
      </Box>
    </Box>
  </Box>
);

};

