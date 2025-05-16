import React, { useEffect, useState } from 'react';
import {
  Box,
  Avatar,
  Typography,
  Button,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
  useTheme,
  Pagination,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate, useParams } from 'react-router-dom';
import { useUserService } from 'src/services/useUserService';
import LoadingComponent from 'src/components/LoadingComponent';
import ErrorComponent from 'src/components/ErrorComponent';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from 'src/contexts/AuthContext';
import { useProjectService } from 'src/services/useProjectService';
import UsersModal from './UsersModal';
import UserPosts from './UserPosts';
import EditUserModal from 'src/features/profile/EditUserModal';
import CatButton from 'src/components/design/CatButton';

export default function UserProfile() {
  const [tabIndex, setTabIndex] = useState(0);
  const theme = useTheme();
  const { userId } = useParams();
  const userService = useUserService();
  const projectService = useProjectService();
  const { t } = useTranslation();
  const { user } = useAuth();

  const [openEditModal, setOpenEditModal] = useState(false);
  const queryClient = useQueryClient();

  const [projectsPage, setProjectsPage] = useState(1);
  const [projectsTotalPages, setProjectsTotalPages] = useState(1);
  const [collaborationsPage, setCollaborationsPage] = useState(1);
  const [collaborationsTotalPages, setCollaborationsTotalPages] = useState(1);


  const [isOpenFollowersModal, setIsOpenFollowersModal] = useState(false);
  const [isOpenFollowingModal, setIsOpenFollowingModal] = useState(false);

  const navigate = useNavigate();

  const { data: userProfile, isLoading: isUserProfileLoading, isError: isUserProfileError, } = useQuery({
    queryFn: async () => {
      if (!!userId) {
        return await userService.getUserById(Number(userId));
      }

      return user;
    },
    queryKey: ["userProfile", userId],
    enabled: !!userId || !!user,
  });

  const { data: userFollowers, isLoading: isUserFollowersLoading, isError: isUserFollowersError, } = useQuery({
    queryFn: () => userService.getFollowers(userProfile!.id),
    queryKey: ["userFollowers", userId],
    enabled: !!userProfile,
  });

  const { data: userFollowing, isLoading: isUserFollowingLoading, isError: isUserFollowingError, } = useQuery({
    queryFn: () => userService.getFollowing(userProfile!.id),
    queryKey: ["userFollowing", userId],
    enabled: !!userProfile,
  });

  const { data: userProjects, isLoading: isUserProjectsLoading, isError: isUserProjectsError, } = useQuery({
    queryFn: () => projectService.getUserMemberProjects(userProfile!.id, projectsPage),
    queryKey: ["userProjects", userId, projectsPage],
    enabled: !!userProfile,
  });

  useEffect(() => {
    if (userProjects) {
      setProjectsTotalPages(userProjects.totalPages);
    }
  }, [userProjects]);

  const { data: userCollaborations, isLoading: isUserCollaborationsLoading, isError: isUserCollaborationsError, } = useQuery({
    queryFn: () => projectService.getUserCollaborationsProjects(userProfile!.id, collaborationsPage),
    queryKey: ["userCollaborations", userId, collaborationsPage],
    enabled: !!userProfile,
  });

  useEffect(() => {
    if (userCollaborations) {
      setCollaborationsTotalPages(userCollaborations.totalPages);
    }
  }, [userCollaborations]);

  const { data: isFollowing, isLoading: followingLoading, isError: followingError } = useQuery({
    queryFn: async () => await userService.isFollowing(userProfile?.id!),
    queryKey: ["following", userProfile?.id],
    enabled: !!userProfile && !!user && userProfile.id != user.id
  })
  const followMutation = useMutation({
    mutationFn: async () => userService.follow(userProfile?.id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["following", userProfile?.id] });
    }
  })

  const unfollowMutation = useMutation({
    mutationFn: async () => userService.unfollow(userProfile?.id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["following", userProfile?.id] });
    }
  })

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  if (isUserProfileLoading || isUserFollowersLoading || isUserFollowingLoading || isUserProjectsLoading || isUserCollaborationsLoading || followingLoading) {
    return <LoadingComponent message={t("loading")} />;
  }

  if (isUserProfileError || isUserFollowersError || isUserFollowingError || isUserProjectsError || isUserCollaborationsError || followingError) {
    return <ErrorComponent message={t("error")} goBackTo={"/"} />;
  }

  return (
    <Box sx={{ flex: 1, p: 2 }}>
      {/* Perfil */}
      <Box
        sx={{
          position: 'relative',
          border: '1px solid #eee',
          borderRadius: 3,
          p: 2,
          mb: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {!userId ? (
          <Button
            startIcon={<EditIcon />}
            variant="outlined"
            color="primary"
            onClick={() => setOpenEditModal(true)}
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              borderRadius: 6,
              zIndex: 1,
            }}
          >
            {t("profile.edit")}
          </Button>) :
          (
            <>
              {isFollowing !== undefined &&
                <>
                  {!isFollowing ?
                    <CatButton
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        borderRadius: 6,
                        zIndex: 1,
                      }}
                      variant="outlined"
                      onClick={() => followMutation.mutate()}
                      disabled={followMutation.isPending}

                    >
                      {t('post.view.follow')}
                    </CatButton>
                    :
                    <CatButton
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        borderRadius: 6,
                        zIndex: 1,
                      }}
                      onClick={() => unfollowMutation.mutate()}
                      disabled={unfollowMutation.isPending}
                    >
                      {t('post.view.following')}
                    </CatButton>
                  }
                </>
              }
            </>
          )
        }

        {userId ? (
          <>
            <Avatar
              src={`data:image/jpeg;base64,${userProfile?.profilePicture}`}
              sx={{ width: 100, height: 100, mb: 1 }}
            />
            <Typography variant="h6">{userProfile?.name}</Typography>
          </>

        ) : (
          <>
            <Avatar
              src={`data:image/jpeg;base64,${user?.profilePicture}`}
              sx={{ width: 100, height: 100, mb: 1 }}
            />
            <Typography variant="h6">{user?.name}</Typography>
          </>

        )

        }
        <Typography color="text" sx={{ mt: 1 }}>
          {userProfile?.email}
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 1, flexWrap: 'wrap' }}>
          <Typography onClick={() => {
            setIsOpenFollowersModal(true);
          }} >{userFollowers?.totalCount} {t("profile.followers")}</Typography>
          <Typography onClick={() => {
            setIsOpenFollowingModal(true);
          }} >{userFollowing?.totalCount} {t("profile.following")}</Typography>
          <Typography >{userProjects?.totalCount} {t("profile.projects.title")}</Typography>
          <Typography >{userCollaborations?.totalCount} {t("profile.collaborations.title")}</Typography>
        </Box>
        <UsersModal
          open={isOpenFollowersModal}
          onClose={() => setIsOpenFollowersModal(false)}
          onClickUser={(userId: number) => navigate(`/profile/${userId}`)}
          title={t("profile.followers")}
          user={userProfile!}
          users={userFollowers?.content!}
          userFunction={userService.getFollowers}
          searchFunction={userService.searchFollowers}
          text={"Followers"}
        />

        <UsersModal
          open={isOpenFollowingModal}
          onClose={() => setIsOpenFollowingModal(false)}
          onClickUser={(userId: number) => navigate(`/profile/${userId}`)}
          title={t("profile.following")}
          user={userProfile!}
          users={userFollowing?.content!}
          userFunction={userService.getFollowing}
          searchFunction={userService.searchFollowing}
          text={"Following"}
        />
      </Box>

      {/* Tabs */}
      <Tabs value={tabIndex} onChange={handleChange} centered sx={{ mb: 2 }}>
        <Tab label={t("profile.posts.title")} />
        <Tab label={t("profile.projects.title")} />
        <Tab label={t("profile.collaborations.title")} />
      </Tabs>

      <Divider sx={{ mb: 2 }} />

      <Box

        sx={{ flexGrow: 1, overflowY: 'auto', maxHeight: 'calc(100vh - 300px)' }}>

        {tabIndex === 0 && (
          <UserPosts
            userId={userProfile!.id}
          />
        )}

        {tabIndex === 1 && (
          userProjects?.totalCount !== 0 ? (
            <>
              {userProjects?.content.map((project) => (
                <Card
                  key={project.id}
                  sx={{
                    mb: 2,
                    borderLeft: `4px solid ${theme.palette.primary.main}`,
                  }}
                  onClick={() => navigate(`/project/${project.id}`)}
                >
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography fontWeight="bold">{project.title}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {project.currency} {project.minAmount} - {project.maxAmount}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      {project.content}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
              {userProjects?.content.length !== undefined && userProjects?.content.length > 0 && (
                <Box display="flex" justifyContent="center" mt={1}>

                  <Pagination
                    count={projectsTotalPages}
                    page={projectsPage}
                    onChange={(_, value) => setProjectsPage(value)}
                    size="small"
                    color="primary"
                  />
                </Box>
              )}
            </>) :
            (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',

                  height: '100%',
                }}
              >
                <Typography variant="h6" color="text">
                  {t("profile.projects.noProjects")}
                </Typography>
              </Box>
            )
        )}
        {tabIndex === 2 && (
          userCollaborations?.totalCount !== 0 ? (
            <>
              {userCollaborations?.content.map((project) => (
                <Card
                  key={project.id}
                  sx={{
                    mb: 2,
                    borderLeft: `4px solid ${theme.palette.primary.main}`,
                  }}
                  onClick={() => navigate(`/project/${project.id}`)}
                >
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography fontWeight="bold">{project.title}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {project.currency} {project.minAmount} - {project.maxAmount}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      {project.content}
                    </Typography>
                  </CardContent>
                </Card>

              ))}
              {userCollaborations?.content.length !== undefined && userCollaborations?.content.length > 0 && (
                <Box display="flex" justifyContent="center" mt={1}>
                  <Pagination
                    count={collaborationsTotalPages}
                    page={collaborationsPage}
                    onChange={(_, value) => setCollaborationsPage(value)}
                    size="small"
                    color="primary"
                  />
                </Box>
              )}
            </>) :
            (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                <Typography variant="h6" color="text">
                  {t("profile.collaborations.noCollaborations")}
                </Typography>
              </Box>
            )
        )
        }
      </Box>
      <EditUserModal
        open={openEditModal}
        onClose={() => setOpenEditModal(false)}
        sx={{
          width: '50%'
        }}
      />
    </Box>
  );
}
