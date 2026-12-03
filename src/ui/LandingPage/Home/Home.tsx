"use client";

import HomeSlider from "../HomeSlider/HomeSlider";
import useHome from "./useHome";
import HomeEventList from "./HomeEventList/HomeEventList";
import HomeCategoryList from "./HomeCategory/HomeCategory";

const Home = () => {
  const {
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
  } = useHome();

  return (
    <div className="space-y-12 lg:space-y-16">
      <HomeSlider
        isLoadingBanner={isLoadingBannerPage}
        isErrorBanner={isErrorBannerPage}
        banners={dataBannerPage?.data}
      />

      <HomeEventList
        urlMore="/event?isFeatured=true"
        title="Featured Events"
        subtitle="Curated concerts and live experiences highlighted this season."
        events={dataFeaturedEventPage}
        isLoading={isLoadingFeaturedEventPage}
        isError={isErrorFeaturedEventPage}
        variant="featured"
      />

      <HomeCategoryList
        Categories={dataCategoriesPage?.data}
        isLoading={isLoadingCategoriesPage}
        isError={isErrorCategoriesPage}
      />

      <HomeEventList
        urlMore="/event"
        title="Latest Events"
        subtitle="Newly published shows and gatherings open for booking."
        events={dataEventHomePage}
        isLoading={isLoadingEventHomePage}
        isError={isErrorEventHomePage}
        variant="grid"
      />
    </div>
  );
};

export default Home;
