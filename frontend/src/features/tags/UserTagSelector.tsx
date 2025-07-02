import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Tag from "src/models/Tag";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useProjectService } from "src/services/useProjectService";
import { useAuth } from "src/contexts/AuthContext";
import LoadingComponent from "src/components/LoadingComponent";
import ErrorComponent from "src/components/ErrorComponent";
import { useTranslation } from "react-i18next";
import CatButton from "src/components/design/CatButton";
import CatTag from "src/components/design/CatTag";
import { useFormik } from "formik";
import * as yup from "yup";
import TagModal from "src/features/tags/TagModal";
import ConfirmModal from "src/components/ConfirmModal";

type UsersModalProps = {
  open: boolean;
  id: number;
  onClose: () => void;
  title: string;
  tagPostFunction: (id: number, tags: number[]) => Promise<void>;
  tagLimit?: number;
  text: string;
};

const UserTagSelector: React.FC<UsersModalProps> = ({
  open,
  id,
  onClose,
  title,
  tagPostFunction,
  tagLimit,
  text,
}) => {
  const [tags, setTags] = useState<Tag[]>([]);
  const projectService = useProjectService();
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const queryClient = useQueryClient();

  const getLabel = (tag: Tag) =>
    i18n.language.startsWith("es") ? tag.tagEs : tag.tagEn;

  const [tagsPage] = useState(1);
  const tagsPageSize = 73;
  const [confirmOpen, setConfirmOpen] = useState(false);


  const formik = useFormik({
    initialValues: {
      tags: [] as number[],
    },
    validationSchema: yup.object({
      tags: yup
        .array()
        .of(yup.number().required())
        .max(tagLimit ?? Infinity, t("project.create.errors.tags.length")),
    }),
    onSubmit: async (values) => {
      try {
        await tagPostFunction(id, values.tags);
        queryClient.invalidateQueries({ queryKey: [text, id] });
        queryClient.invalidateQueries({ queryKey: ["feed", 1] });
        onClose();
      } catch (err) {
        console.error("Error uploading user tags", err);
      }
    },
  });

  const { isLoading: isTagsLoading, isError: isTagsError } = useQuery({
    queryFn: async () => {
      const response = await projectService.getAllTags(tagsPage, tagsPageSize);
      setTags(response.content);
      return response;
    },
    queryKey: ["allTags", user?.id],
    enabled: !!user,
  });

  const handleToggle = (tagId: number) => {
    const selected = formik.values.tags;
    const isSelected = selected.includes(tagId);

    const newTags = isSelected
      ? selected.filter((id) => id !== tagId)
      : [...selected, tagId];

    formik.setFieldValue("tags", newTags, true);
  };

  if (isTagsLoading) {
    return <LoadingComponent message={t("loading")} />;
  }

  if (isTagsError) {
    return <ErrorComponent message={t("error")} goBackTo="/" />;
  }

  return (
    <TagModal
      sx={{ maxWidth: 1000 }}
      open={open}
      onClose={() => { }}
      disableEscapeKeyDown
      disableBackdropClick
    >
      <Box maxWidth="1000px" width="100%">
        <Typography variant="h4" fontWeight="bold" mb={4} textAlign="center">
          {title}
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={1} justifyContent="center">
          {tags.map((tag) => (
            <CatTag
              key={tag.id}
              label={getLabel(tag)}
              color={formik.values.tags.includes(tag.id) ? "primary" : "default"}
              variant={formik.values.tags.includes(tag.id) ? "filled" : "outlined"}
              onClick={() => handleToggle(tag.id)}
            />
          ))}
        </Box>

        {formik.errors.tags && (
          <Typography
            color="error"
            textAlign="center"
            mt={2}
            fontSize="0.9rem"
          >
            {formik.errors.tags}
          </Typography>
        )}

        <Box display="flex" justifyContent="center" mt={3}>
          <CatButton
            disabled={formik.values.tags.length === 0 || !!formik.errors.tags}
            onClick={() => setConfirmOpen(true)}
          >
            {t("common.save")}
          </CatButton>
        </Box>
        <ConfirmModal

          open={confirmOpen}
          message={t("common.confirmationMessage")}
          onConfirm={() => {
            setConfirmOpen(false);
            formik.handleSubmit();
          }}
          onCancel={() => setConfirmOpen(false)}
        />

      </Box>
    </TagModal>
  );
};

export default UserTagSelector;
