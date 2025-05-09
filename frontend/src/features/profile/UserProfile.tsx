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
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from 'src/contexts/AuthContext';
import { useProjectService } from 'src/services/useProjectService';
import { usePostService } from 'src/services/usePostService';
import User from 'src/models/User';
import UsersModal from './UsersModal';

export default function UserProfile() {
  const [tabIndex, setTabIndex] = useState(0);
  const theme = useTheme();
  const { userId } = useParams();
  const userService = useUserService();
  const projectService = useProjectService();
  const postService = usePostService();
  const { t } = useTranslation();
  const { user, handleEditProfile, uploadProfilePicture } = useAuth();
  const queryClient = useQueryClient();



  const [openEditModal, setOpenEditModal] = useState(false);
  const [profilePicture, setProfilePicture] = useState(user?.profilePicture || "");
  const [profilePictureFile, setProfilePictureFile] = useState<null | File>(null);
  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [repeatNewPassword, setRepeatNewPassword] = useState("");


  const [projectsPage, setProjectsPage] = useState(1);
  const [projectsTotalPages, setProjectsTotalPages] = useState(1);
  const [collaborationsPage, setCollaborationsPage] = useState(1);
  const [collaborationsTotalPages, setCollaborationsTotalPages] = useState(1);


  const [isOpenFollowersModal, setIsOpenFollowersModal] = useState(false);
  const [isOpenFollowingModal, setIsOpenFollowingModal] = useState(false);

  const navigate = useNavigate();


  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePictureFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setProfilePicture(base64);
      };
      reader.readAsDataURL(file);
    }
  };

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

  // const { data: userPosts, isLoading: isUserPostsLoading, isError: isUserPostsError, } = useQuery({
  //   // queryFn: () => postService.getProjectPosts(userProfile!.id),

  //   queryKey: ["userPosts", userId],
  //   enabled: !!userProfile,
  // });

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  if (isUserProfileLoading || isUserFollowersLoading || isUserFollowingLoading || isUserProjectsLoading || isUserCollaborationsLoading) {
    return <LoadingComponent message={t("loading")} />;
  }

  if (isUserProfileError || isUserFollowersError || isUserFollowingError || isUserProjectsError || isUserCollaborationsError) {
    return <ErrorComponent message={t("error")} goBackTo={"/"} />;
  }

  const handleSaveProfile = async () => {

    if (profilePictureFile) {
      await uploadProfilePicture(profilePictureFile);
    }

    if (userProfile?.provider === "local") {
      await handleEditProfile(name, password, newPassword, repeatNewPassword);
    } else {
      await handleEditProfile(name);
    }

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
        {!userId &&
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
          </Button>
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
          <Typography onClick={(e) => {
            setIsOpenFollowersModal(true);
          }} >{userFollowers?.totalCount} {t("profile.followers")}</Typography>
          <Typography onClick={(e) => {
            setIsOpenFollowingModal(true);
          }} >{userFollowing?.totalCount} {t("profile.following")}</Typography>
          <Typography >{userProjects?.totalCount} {t("profile.projects.title")}</Typography>
          <Typography >{userCollaborations?.totalCount} {t("profile.collaborations.title")}</Typography>
        </Box>
        <UsersModal
          open={isOpenFollowersModal}
          onClose={() => setIsOpenFollowersModal(false)}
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


      {tabIndex === 0 && (
        // userPosts?.totalCount !== 0 ? (
        //   <>
        //     {userPosts?.content.map((post) => (
        //       <Card
        //         key={post.id}
        //         sx={{
        //           mb: 2,
        //           borderLeft: `4px solid ${theme.palette.primary.main}`,
        //         }}
        //       >
        //         <CardContent>
        //           <Box display="flex" justifyContent="space-between" alignItems="center">
        //             <Box>
        //               <Typography fontWeight="bold">{post.title}</Typography>
        //               <Typography variant="caption" color="textSecondary">
        //                 {post.projectTitle} 
        //               </Typography>
        //             </Box>
        //           </Box>
        //           <Typography variant="body2" sx={{ mt: 0.5 }}>
        //             {post.content}
        //           </Typography>
        //         </CardContent>
        //       </Card>
        //     ))}
        //   </>) :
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
              {t("profile.posts.noPosts")}
            </Typography>
          </Box>
        )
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
      {openEditModal && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            bgcolor: 'rgba(0,0,0,0.5)',
            zIndex: 1300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={() => setOpenEditModal(false)}
        >
          <Box
            sx={{
              backgroundColor: 'white',
              borderRadius: 3,
              p: 3,
              minWidth: 400,
              maxWidth: '90vw',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Typography variant="h6" gutterBottom>{t("profile.editProfile")}</Typography>

            <Box display="flex" flexDirection="column" gap={2} >
              <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                <Avatar
                  src={`data:image/jpeg;base64,${profilePicture}`}
                  sx={{ width: 80, height: 80 }}
                />
                <Button variant="outlined" component="label">
                  {t("profile.changePicture")}
                  <input type="file" hidden accept="image/*" onChange={handleProfilePictureChange} />
                </Button>
              </Box>


              <Box>
                <Typography variant="subtitle2">{t("profile.name")}</Typography>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #ccc' }}
                />
              </Box>

              <Box>
                <Typography variant="subtitle2">{t("profile.email")}</Typography>
                <input
                  type="text"
                  value={email}
                  disabled
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: 4,
                    border: '1px solid #ccc',
                    backgroundColor: '#f5f5f5',
                    color: '#888',
                  }}
                />
              </Box>
              {user?.provider === "local" && (
                <>
                  <Box>
                    <Typography variant="subtitle2">{t("profile.currentPassword")}</Typography>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #ccc' }}
                    />
                  </Box>

                  <Box>
                    <Typography variant="subtitle2">{t("profile.newPassword")}</Typography>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      disabled={!password}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 4,
                        border: '1px solid #ccc',
                        backgroundColor: !password ? '#f5f5f5' : '#fff',
                      }}
                    />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2">{t("profile.repeatNewPassword")}</Typography>
                    <input
                      type="password"
                      value={repeatNewPassword}
                      onChange={(e) => setRepeatNewPassword(e.target.value)}
                      disabled={!newPassword}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 4,
                        border: '1px solid #ccc',
                        backgroundColor: !password ? '#f5f5f5' : '#fff',
                      }}
                    />
                  </Box>
                </>
              )}

              <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
                <Button variant="outlined" onClick={() => setOpenEditModal(false)}>{t("common.cancel")}</Button>
                <Button variant="contained" onClick={() => {
                  handleSaveProfile();
                  setOpenEditModal(false);
                }}>
                  {t("common.save")}
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      )}

    </Box>
  );
}
