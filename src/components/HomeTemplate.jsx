import React from 'react'
import AboutUs from './AboutUs'
// import PanelMembers from './PanelMembers'
// import EventSchedule from './EventSchedule'
import Partners from './Partners'
import Tracks from './Tracks'
import EventSchedule from './EventSchedule'
import Carousel from './BannerCarousel'
import EpmsAbout from './Epms_Home'
import OratorsHome from './Orators_Home'
import Venue from './Venue'
// import Epms from './epms/Epms'


const HomeTemplate = () => {
  return (
    <>
    <AboutUs />
    <Carousel />
      <EpmsAbout />
      <Tracks />
      <OratorsHome />
      <EventSchedule height={50} name="View all" link='/international-foodmeet-event-schedule' />
      <Venue />
      <Partners />
    </>
  )
}

export default HomeTemplate
