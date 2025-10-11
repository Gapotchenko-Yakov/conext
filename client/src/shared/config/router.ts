export const AppRoutes = {
  HOME: 'home',
  ABOUT: 'about',
  PROFILE: 'profile',
} as const;

export const RoutePaths = {
  [AppRoutes.HOME]: '/',
  [AppRoutes.ABOUT]: '/about',
  [AppRoutes.PROFILE]: '/profile/:id',
} as const;

export const getRouterLink = {
  [AppRoutes.HOME]: () => '/',
  [AppRoutes.ABOUT]: () => '/about',
  [AppRoutes.PROFILE]: (id: string) => `/profile/${id}`,
};
