import AuthForm from '@/components/auth/AuthForm';

export const metadata = { title: 'Log In — DepthStudio' };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
