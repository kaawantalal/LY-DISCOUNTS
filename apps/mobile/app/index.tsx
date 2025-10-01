import { Redirect } from 'expo-router';
import { useUser } from '../src/state/appStore';

export default function Index() {
  const user = useUser();

  // Redirect to auth if not logged in, otherwise to tabs
  if (!user.id) {
    return <Redirect href="/auth" />;
  }

  return <Redirect href="/(tabs)" />;
}
