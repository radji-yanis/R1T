import { useEffect, useState } from "react";
import { getRegisteredMatches } from "../api/registration";
import { useToast } from "../components/ToastNotification/useToast";
import { useAuth } from "../context/useAuth";

import Header from "../components/Header/Header";
import Card from "../components/Card/Card";
import CreateDrawer from "../components/CreateDrawer/CreateDrawer";
import MatchDrawer from "../components/MatchDrawer/MatchDrawer";
import Button from "../components/Button/Button";
import Loader from "../components/Loader/Loader";
import SimpleMessage from "../components/SimpleMessage/SimpleMessage";

export default function MesMatchs() {
  const [openedDrawer, setOpenedDrawer] = useState(false);
  const [detailedMatchId, setDetailedMatchId] = useState(null);
  const [openedMatchDrawer, setOpenedMatchDrawer] = useState(false);

  const [registeredMatches, setRegisteredMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const toast = useToast();
  const { user } = useAuth();

  const organizedMatches = registeredMatches.filter(
    (match) => match.organisateur_id === user?.id,
  );

  useEffect(() => {
    let ignore = false;

    async function fetchInitialMatches() {
      try {
        const allMatches = await getRegisteredMatches();
        if (!ignore) setRegisteredMatches(allMatches);
      } catch {
        if (!ignore) {
          toast.error({
            title: "Erreur inattendue",
            message: "Impossible de charger les matchs.",
          });
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchInitialMatches();

    return () => {
      ignore = true;
    };
  }, []);

  const reloadMatches = async () => {
    setIsLoading(true);
    try {
      const allMatches = await getRegisteredMatches();
      setRegisteredMatches(allMatches);
    } catch {
      toast.error({
        title: "Erreur inattendue",
        message: "Impossible de charger les matchs.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header titre="Mes matchs" />
      <section className="section">
        <h2 className="h2-min">J'ORGANISE</h2>
        {isLoading ? (
          <Loader />
        ) : (
          <>
            {organizedMatches.length === 0 ? (
              <SimpleMessage content="Aucun match organisé" />
            ) : (
              organizedMatches.map((match) => (
                <Card
                  key={match.id}
                  openedDrawer={openedMatchDrawer}
                  detailedMatchId={detailedMatchId}
                  setDetailedMatchId={setDetailedMatchId}
                  {...match}
                />
              ))
            )}
            <Button onClick={() => setOpenedDrawer(true)} isSecondary>
              NOUVEAU MATCH
            </Button>
          </>
        )}
      </section>
      <section>
        <h2 className="h2-min">JE JOUE</h2>
        {isLoading ? (
          <Loader />
        ) : (
          <>
            {registeredMatches.length === 0 ? (
              <SimpleMessage content="Aucun match rejoint" />
            ) : (
              registeredMatches.map((match) => (
                <Card
                  key={match.id}
                  openedDrawer={openedMatchDrawer}
                  detailedMatchId={detailedMatchId}
                  setDetailedMatchId={setDetailedMatchId}
                  {...match}
                />
              ))
            )}
          </>
        )}
      </section>
      <CreateDrawer
        openedDrawer={openedDrawer}
        setOpenedDrawer={setOpenedDrawer}
        onMatchCreated={reloadMatches}
      />
      <MatchDrawer
        openedDrawer={openedMatchDrawer}
        setOpenedDrawer={setOpenedMatchDrawer}
        detailedMatchId={detailedMatchId}
        setDetailedMatchId={setDetailedMatchId}
        onRegistrationChange={reloadMatches}
      />
    </>
  );
}
