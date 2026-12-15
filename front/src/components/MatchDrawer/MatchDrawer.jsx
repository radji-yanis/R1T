import { useState, useEffect, memo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';

import BottomDrawer from '../BottomDrawer/BottomDrawer';
import Button from '../Button/Button';
import { useToast } from '../ToastNotification/useToast';

import { formatDate } from '../../utils';
import { cancelRencontre, getRencontreById } from '../../api/rencontres';
import { addUserInMatch, removeUserFromMatch } from '../../api/registration';
import { useAuth } from '../../context/useAuth';

import 'swiper/css';
import 'swiper/css/free-mode';
import styles from './MatchDrawer.module.css';

const cleanFormats = {
  foot5: [
    <>
      5<span className={styles.card_versus}>v</span>5
    </>,
    10,
  ],
  foot7: [
    <>
      7<span className={styles.card_versus}>v</span>7
    </>,
    14,
  ],
  foot11: [
    <>
      11<span className={styles.card_versus}>v</span>11
    </>,
    22,
  ],
};

export default function MatchDrawer({
  openedDrawer,
  setOpenedDrawer,
  detailedMatchId,
  setDetailedMatchId,
  onRegistrationChange = null,
}) {
  const [details, setDetails] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const toast = useToast();
  const { user } = useAuth();

  const handleOpenChange = isOpen => {
    setOpenedDrawer(isOpen);
    if (!isOpen) {
      setDetailedMatchId(null);
    }
  };

  const handleRegistration = async () => {
    setSubmitting(true);
    try {
      await addUserInMatch(detailedMatchId);
      toast.success({
        title: 'Inscription réussie',
        message: 'Rendez vous pris sur le r1t. ⚽️',
      });
      if (onRegistrationChange) onRegistrationChange();
      handleOpenChange(false);
    } catch (error) {
      toast.error({
        title: 'Inscription échouée',
        message: error.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleUnregistration = async () => {
    setSubmitting(true);
    try {
      await removeUserFromMatch(detailedMatchId);
      toast.success({
        title: 'Désinscription réussie',
        message: 'Dommage, à la revoyure ! 👋',
      });
      if (onRegistrationChange) onRegistrationChange();
      handleOpenChange(false);
    } catch (error) {
      toast.error({
        title: 'Désinscription échouée',
        message: error.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancellation = async () => {
    setSubmitting(true);
    try {
      await cancelRencontre(detailedMatchId);
      toast.success({
        title: 'Annulation de match réussie',
        message: 'Ton match a bien disparu des radars',
      });
    } catch (error) {
      toast.error({
        title: 'Annulation de match échouée',
        message: error.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  let stickyFooter;
  if (details?.organisateur_id === user?.id) {
    stickyFooter = (
      <Button onClick={handleCancellation} disabled={submitting}>
        Annuler le match
      </Button>
    );
  } else if (
    details?.inscrits?.some(registeredUser => registeredUser.id === user?.id)
  ) {
    stickyFooter = (
      <Button onClick={handleUnregistration} disabled={submitting}>
        Se désinscrire
      </Button>
    );
  } else {
    stickyFooter = (
      <Button onClick={handleRegistration} disabled={submitting}>
        S'inscrire
      </Button>
    );
  }

  useEffect(() => {
    if (detailedMatchId === null) return;
    let ignore = false;

    async function fetchDetails() {
      try {
        const data = await getRencontreById(detailedMatchId);
        if (!ignore) {
          setDetails(data);
          setOpenedDrawer(true);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
          toast.error({
            title: 'Erreur',
            message: 'Impossible de charger les détails du match.',
          });
        }
      }
    }

    fetchDetails();

    return () => {
      ignore = true;
    };
  }, [detailedMatchId, setOpenedDrawer, toast]);

  return (
    <BottomDrawer
      open={openedDrawer}
      setOpen={handleOpenChange}
      stickyFooter={stickyFooter}
    >
      {details && (
        <div>
          <div className={styles.details_top}>
            <div className={styles.details_topLeft}>
              <h2 className="h2">{details.titre}</h2>
              <p className={styles.details_subTitle}>
                {details.lieu}
                <br /> {formatDate(details.date_heure)}
              </p>
            </div>
            <div className={styles.details_topRight}>
              <span className={styles.details_format}>
                {cleanFormats[details.format][0]}
              </span>
            </div>
          </div>
          {details.description && (
            <div className={styles.details_description}>
              <h3 className="h3">Description</h3>
              <p>{details.description}</p>
            </div>
          )}
          <h3 className="h3">
            Inscrits ({details.nb_inscrits}/{cleanFormats[details.format][1]})
          </h3>
          <div
            className={styles.subscribed}
            data-base-ui-swipe-ignore
            style={{ touchAction: 'pan-y' }}
          >
            <Swiper
              className={styles.subscribed_swiper}
              modules={[FreeMode]}
              freeMode={{
                enabled: true,
                momentum: true,
                momentumBounce: true,
                momentumBounceRatio: 1.5,
              }}
              spaceBetween={10}
              slidesPerView={'auto'}
            >
              {details.inscrits.map(inscrit => (
                <SwiperSlide
                  key={inscrit.id}
                  className={styles.subscribed_card}
                >
                  <div className={styles.subscribed_avatar}>
                    <img
                      src={`/avatars_sans_fond/${inscrit.avatar_id}.png`}
                      alt="Avatar"
                    />
                  </div>
                  <span className={styles.subscribed_pseudo}>
                    {inscrit.pseudo}
                  </span>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </BottomDrawer>
  );
}
