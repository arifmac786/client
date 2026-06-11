import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  useGetCurrentUserQuery,
} from "../features/auth/authApi";

import {
  setUser,
  clearUser,
} from "../features/auth/authSlice";

const useAuthBootstrap = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const {
    data,
    isSuccess,
    isError,
    isLoading,
  } = useGetCurrentUserQuery();

  useEffect(() => {
    if (isSuccess && data?.data) {
      dispatch(
        setUser(data.data)
      );
    }
  }, [
    isSuccess,
    data,
    dispatch,
  ]);

  useEffect(() => {
    if (isError) {
      dispatch(clearUser());
    }
  }, [isError, dispatch]);

  return {
    isLoading: isLoading || (isSuccess && data?.data && !user),
  };
};

export default useAuthBootstrap;