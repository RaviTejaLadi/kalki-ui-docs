import { Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorPage } from 'kalki-ui';
import Head from '@/components/Head';

export default function NotFoundScreen() {
  const navigate = useNavigate();

  return (
    <Fragment>
      <Head title="Page not found" />
      <ErrorPage variant="404" onGoBack={() => navigate(-1)} onBackToHome={() => navigate('/')} />
    </Fragment>
  );
}
