import { authMiddleware } from '@clerk/nextjs/server';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export default authMiddleware({
  publicRoutes: DEMO_MODE 
    ? ['/((?!api/auth).*)'] 
    : ['/', '/sign-in', '/sign-up'],
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};