import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    IconButton,
    List,
    ListItemAvatar,
    Avatar,
    ListItemText,
    Box,
    ListItemButton,
    Pagination
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import User from 'src/models/User';
import { useQuery } from '@tanstack/react-query';
import LoadingComponent from 'src/components/LoadingComponent';
import ErrorComponent from 'src/components/ErrorComponent';
import { useTranslation } from 'react-i18next';
import PagedContent from 'src/models/PagedContent';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';




type UsersModalProps = {
    open: boolean;
    onClose: () => void;
    onClickUser: (userId: number) => void;
    title: string;
    user: User;
    users: User[];
    userFunction: (id: number, page?: number, pageSize?: number) => Promise<PagedContent<User>>;
    searchFunction: (id: number, name: string, page?: number, pageSize?: number) => Promise<PagedContent<User>>;
    text: string;
};

const UsersModal: React.FC<UsersModalProps> = ({
    open,
    onClose,
    onClickUser,
    title,
    user,
    users,
    userFunction,
    searchFunction,
    text
}) => {
    const [search, setSearch] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');
    const { t } = useTranslation();

    const [searchResults, setSearchResults] = useState<User[]>([]);
    const [searchResultsPage, setSearchResultsPage] = useState(1);
    const [searchTotalPages, setSearchTotalPages] = useState(1);

    const [usersList, setUsersList] = useState<User[]>(users);
    const [usersPage, setUsersPage] = useState(1);
    const [usersTotalPages, setUsersTotalPages] = useState(1);


    const { data: searchResultsData, isLoading: isSearchLoading, isError: isSearchError, } = useQuery({
        queryFn: async () => await searchFunction(user!.id, search, searchResultsPage),
        queryKey: ["userSearch", user.id, submittedSearch, searchResultsPage],
        enabled: !!user && submittedSearch !== '',
    });

    useEffect(() => {
        if (searchResultsData) {
            setSearchResults(searchResultsData.content);
            setSearchTotalPages(searchResultsData.totalPages);
        }
    }, [searchResultsData]);

    const { data: usersData, isLoading: isUsersLoading, isError: isUsersError, } = useQuery({
        queryFn: async () => await userFunction(user!.id, usersPage),
        queryKey: ["user" + text, user.id, usersPage],
        enabled: !!user && submittedSearch === '',
    });

    useEffect(() => {
        if (usersData) {
            setUsersList(usersData.content);
            setUsersTotalPages(usersData.totalPages);
        }
    }, [usersData]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        if (e.target.value.trim() === '') {
            setSubmittedSearch('');
        }
    };

    const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            setSubmittedSearch(search);
        }
    };



    if (isSearchLoading || isUsersLoading) {
        return <LoadingComponent message={t("loading")} />;
    }

    if (isSearchError || isUsersError) {
        return <ErrorComponent message={t("error.message")} goBackTo={"/"} />;
    }

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>
                {title}
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{ position: 'absolute', right: 8, top: 8 }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search users..."
                    value={search}
                    onChange={handleSearchChange}
                    onKeyDown={handleSearchSubmit}
                    sx={{ mb: 2 }}
                />


                {submittedSearch.trim() !== '' ? (
                    searchResults.length === 0 ? (
                        <Box display="flex" justifyContent="center" alignItems="center" py={4}>
                            {t("common.no-results-search")}
                        </Box>
                    ) : (
                        <>
                            <List>
                                {searchResults.map((user) => (
                                    <ListItemButton key={user.id} onClick={() => {
                                        onClose();
                                        onClickUser(user.id);
                                    }}>
                                        <ListItemAvatar>
                                            <Avatar src={`data:image/jpeg;base64,${user.profilePicture}`} style={{ marginRight: 8 }} />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={user.name}
                                            secondary={`${user.email}`}
                                        />
                                    </ListItemButton>
                                ))}

                            </List>
                            <Box display="flex" justifyContent="center" mt={1}>
                                <Pagination
                                    id='paginationSearch'
                                    count={searchTotalPages}
                                    page={searchResultsPage}
                                    onChange={(_, value) => setSearchResultsPage(value)}
                                    size="small"
                                    color="primary"
                                />
                            </Box>
                        </>
                    )

                ) : (usersList.length === 0 ? (
                            <Box display="flex" justifyContent="center" alignItems="center" py={4}>
                                {t("common.no-users")}
                            </Box>
                        ) : (
                            <>
                                <List>
                                    {usersList.map((user) => (
                                        <ListItemButton key={user.id} onClick={() => {
                                            onClose();
                                            onClickUser(user.id);
                                        }}>
                                            <ListItemAvatar>
                                                <Avatar src={`data:image/jpeg;base64,${user.profilePicture}`} style={{ marginRight: 8 }} />
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={user.name}
                                                secondary={`${user.email}`}
                                            />
                                        </ListItemButton>
                                    ))}
                                </List>
                                <Box display="flex" justifyContent="center" mt={1}>
                                    <Pagination
                                        id='paginationUsers'
                                        count={usersTotalPages}
                                        page={usersPage}
                                        onChange={(_, value) => setUsersPage(value)}
                                        size="small"
                                        color="primary"
                                    />
                                </Box>
                            </>
                        )

                )

                }


            </DialogContent>
        </Dialog>
    );
};

export default UsersModal;
