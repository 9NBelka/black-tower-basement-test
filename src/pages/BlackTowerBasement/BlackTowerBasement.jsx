import AboutUs from '../../components/AboutUs/AboutUs';
import Contacts from '../../components/Contacts/Contacts';
import Footer from '../../components/Footer/Footer';
import Header from '../../components/Header/Header';
import HeroScreen from '../../components/HeroScreen/HeroScreen';
import OurGamePortfolio from '../../components/OurGamePortfolio/OurGamePortfolio';
import OurTeam from '../../components/OurTeam/OurTeam';
import './BlackTowerBasement.module.scss';

export default function BlackTowerBasement() {
  const onFooterAndHeaderTextLinksMain = [
    {
      title: 'About',
      linkToPage: 'aboutUs',
    },
    {
      title: 'Games',
      linkToPage: 'ourGames',
    },
    // {
    //   title: 'Our Team',
    //   linkToPage: 'ourTeam',
    // },
    {
      title: 'Contact',
      linkToPage: 'contacts',
    },
  ];

  return (
    <div>
      <Header onHeaderTextLinks={onFooterAndHeaderTextLinksMain} />
      <HeroScreen />
      <AboutUs />
      <OurGamePortfolio />
      <Contacts />
      {/* <OurTeam /> */}
      <Footer onHeaderTextLinks={onFooterAndHeaderTextLinksMain} />
    </div>
  );
}
