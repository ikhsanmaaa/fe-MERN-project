"use client";

import bannerServices from "@/services/banner.services";
import {
  LIMIT_BANNER,
  LIMIT_CATEGORY,
  LIMIT_EVENT,
  PAGE_DEFAULT,
} from "@/constants/list.constants";
import { useQuery } from "@tanstack/react-query";
import eventServices from "@/services/events.services";
import categoryServices from "@/services/category.services";

const useHome = () => {
  const getBanner = async () => {
    const params = `limit=${LIMIT_BANNER}&page=${PAGE_DEFAULT}`;
    const res = await bannerServices.getBanner(params);
    return res.data;
  };

  const {
    data: dataBannerPage,
    isLoading: isLoadingBannerPage,
    isError: isErrorBannerPage,
  } = useQuery({
    queryKey: ["Banner"],
    queryFn: getBanner,
  });

  const currentEventQuery = `limit=${LIMIT_EVENT}&page=${PAGE_DEFAULT}&isPublish=true`;

  const getEventsHomePage = async (params: string) => {
    const res = await eventServices.getEvents(params);
    return res.data.data;
  };

  const {
    data: dataEventHomePage,
    isLoading: isLoadingEventHomePage,
    isError: isErrorEventHomePage,
  } = useQuery({
    queryKey: ["EventHomePage"],
    queryFn: () => getEventsHomePage(currentEventQuery),
  });

  const {
    data: dataFeaturedEventPage,
    isLoading: isLoadingFeaturedEventPage,
    isError: isErrorFeaturedEventPage,
  } = useQuery({
    queryKey: ["FeaturedEvent"],
    queryFn: () => getEventsHomePage(`${currentEventQuery}&isFeatured=true`),
  });

  const getCategories = async () => {
    const params = `limit=${LIMIT_CATEGORY}&page=${PAGE_DEFAULT}`;
    const res = await categoryServices.getCategories(params);
    return res.data;
  };

  const {
    data: dataCategoriesPage,
    isLoading: isLoadingCategoriesPage,
    isError: isErrorCategoriesPage,
  } = useQuery({
    queryKey: ["Categories"],
    queryFn: getCategories,
  });

  return {
    dataBannerPage,
    isLoadingBannerPage,
    isErrorBannerPage,

    dataEventHomePage,
    isLoadingEventHomePage,
    isErrorEventHomePage,

    dataFeaturedEventPage,
    isLoadingFeaturedEventPage,
    isErrorFeaturedEventPage,

    dataCategoriesPage,
    isLoadingCategoriesPage,
    isErrorCategoriesPage,
  };
};

export default useHome;
