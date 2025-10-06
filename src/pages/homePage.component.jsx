  // import { Navbar } from "../components/navbar.component"
import {IvyLeagueSection} from "../components/topSection.component";
import { TrackRecordSection } from "../components/companies.components";
 import { ProjectVideoSlider } from "../components/videoSlider.component";
 import {StellarCareerSection} from "../components/careerSection.component";
 import { TechLeadersMarquee } from "../components/staffSlider.component";
 import {MeetTheTeamSlider}from"../components/trusteeslider.component";
 import { SocialFollowSection } from "../components/socialMedia.component";
 import {CtaSection} from "../components/contactRed.component";
 import { DepartmentsSection} from "../components/branchSection..component";
 import { FacilitiesSlider } from "../components/facilities.component";
 import { FaqSection } from "../components/faq's.component";
 import { CollegeNotificationMarquee } from "../components/notfication.component";
//  import { Footer } from "../components/footer.component";
 import { CampusTour } from "../components/campusTour.component";
export const Home = ()=>(
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" id="home">
      <CollegeNotificationMarquee></CollegeNotificationMarquee>
     <IvyLeagueSection></IvyLeagueSection>
     <TrackRecordSection></TrackRecordSection>
     <ProjectVideoSlider></ProjectVideoSlider>
     <StellarCareerSection></StellarCareerSection>
     <DepartmentsSection></DepartmentsSection>
     <FacilitiesSlider></FacilitiesSlider>
     <TechLeadersMarquee></TechLeadersMarquee>
     <CampusTour></CampusTour>
     <MeetTheTeamSlider></MeetTheTeamSlider>
     <SocialFollowSection></SocialFollowSection>
     <CtaSection></CtaSection>
     <FaqSection></FaqSection>
    </div>
)