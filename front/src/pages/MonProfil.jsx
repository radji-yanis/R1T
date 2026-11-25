import Header from '../components/Header/Header';
import Profile from '../components/Profile/Profile';
import Button from '../components/Button/Button';
import Loader from '../components/Loader/Loader';
import { useAuth } from '../context/useAuth';

export default function MonProfil() {
  const { user, loading, logout } = useAuth();

  return (
    <>
      <Header titre="Mon profil" />
      {loading ? (
        <Loader />
      ) : (
        <>
          <Profile userProfile={user} />
          <Button style={{ marginBottom: 'var(--space-sm)' }}>
            Modifier le profil
          </Button>
          <Button onClick={logout} isSecondary>
            Déconnexion
          </Button>
        </>
      )}
    </>
  );
}
