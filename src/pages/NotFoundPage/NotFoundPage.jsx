import scss from './NotFoundPage.module.scss';

export default function NotFoundPage() {
  const handleBack = () => {
    window.location.href = '/';
  };
  return (
    <div className={scss.backgroundBlock}>
      <div className={scss.container}>
        <div className={scss.notFoundPageBlock}>
          <img src='/images/logo-about-us.png' alt='NotFoundPageImage' />
          <h2>Page not found</h2>
          <p className={scss.notFoundPageDescriptionOrange}>
            We seem to have lost track. Shall we go back to the main page?
          </p>
          <button className={scss.notFoundPageButton} onClick={handleBack}>
            Main page
          </button>
        </div>
      </div>
    </div>
  );
}
