import { BadgeCheck, ChevronDown, Copyright, Facebook, Globe, Linkedin, MoveRight, Twitter } from "lucide-react";

import Heroimg from "./img/Hero-section-1.png"
import Section2 from "./img/section-2.png"
import Section3 from "./img/section-3.png"
import Section4 from "./img/section-4.png"
import Section5 from "./img/section-5.png"
import Section6 from "./img/section-6.png"
import Section7 from "./img/section-7.png"
import Section8 from "./img/section-8.png"
import apple from "./img/apple.png"
import google from "./img/google1.png"
import microsoft from "./img/microsoft.png"
import slck from "./img/slack.png"
import person from "./img/person.png"
import appleWhite from "./img/apple-white.png"
import microsoftWhite from "./img/microsoft-white-1.png"
import adroind from "./img/adroind-white-1.png"

export default function LandingPage() {
  return (
    <>
      <div className="section-1  h-full w-full" style={{ backgroundColor: "#043873" }}>
        <nav className="navbar text-white flex items-center justify-around p-4">
          <div>
            <p className="text-white text-xl font-bold p-1">WhiteSpace</p>
          </div>
          <div>
            <div className="flex items-center gap-6 text-white text-lg font-medium md:flex lg:flex">
              <p className="flex justify-center">product<ChevronDown className="pt-2" />  </p>
              <p className="flex justify-center">solutions <ChevronDown className="pt-2" /> </p>
              <p className="flex justify-center">contact <ChevronDown className="pt-2" /> </p>
              <p className="flex justify-center">Price <ChevronDown className="pt-2" /> </p>
            </div>
          </div>
          <div className="flex items-center gap-4">

            <button className=" text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#ffe492" }}>
              Login
            </button>
            <button className="flex gap-1 text-white px-4 py-2 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Get Started  <MoveRight />
            </button>
          </div>
        </nav>
        {/* section 1.1 hero section */}
        <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Get More Done With </h1>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">WhiteSpace</p>
            <p className="text-lg text-white">Project Management Software that helps teams collaborate and get more done , <br />analyze and manage everyday tasks</p>
            <br />
            <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Try WhiteSpace free  <MoveRight />
            </button>
          </div>
          <div>
            <img src={Heroimg} alt="Hero Image" className="w-full h-auto max-w-2xl" />
          </div>
        </div>
      </div>
      {/* section 2 */}

      <div>
        <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Project </h1>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Management</p>
            <p className="text-lg text-gray-800">Image Video, PFDs and audio files are supported. create math expressions and <br />diagrams directly from the app. take Photos with the mobile  app and save them <br /> to a note</p>
            <br />
            <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Get Start <MoveRight />
            </button>
          </div>
          <div>
            <img src={Section2} alt="Hero Image" className="w-lvw h-auto max-w-2xl" />
          </div>
        </div>
      </div>

      {/* section 3 */}
      <div>
        <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]">
          <div>
            <img src={Section3} alt="Hero Image" className="w-lvw h-auto max-w-2xl" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Work Toggether </h1>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Management</p>
            <p className="text-lg text-gray-800">With Whitespace and share your note colleauges and collaborators on them. <br /> You can also publish a note to the internet and share the URL with others</p>
            <br />
            <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Try it Now <MoveRight />
            </button>
          </div>

        </div>
      </div>

      {/* section 4 */}

      <div>
        <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]" style={{ backgroundColor: "#043873" }}>
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Use as Extension </h1>
            <p className="text-lg text-white">Uses Web clipper Extensios , available for Chrome and Firefox , to save web pages <br />or take screenShorts as notes</p>
            <br />
            <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Let's Go <MoveRight />
            </button>
          </div>
          <div>
            <img src={Section4} alt="Hero Image" className="w-lvw h-auto max-w-2xl" />
          </div>
        </div>
      </div>

      {/* section 5 */}

      <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]">
        <div>
          <img src={Section5} alt="Hero Image" className="w-lvw h-auto max-w-2xl" />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Customise it to  </h1>
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">You needs</p>
          <p className="text-lg text-gray-800">Customise the app with plugins, custom themes, and multiple text editors (Rich <br /> Text or Markdown). Or create your own scripts and plugins using the Extension <br /> API</p>
          <br />
          <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
            Let's Go <MoveRight />
          </button>
        </div>

      </div>

      {/* section 6 */}

      <div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 mt-6 text-center">Choose Your Plan</h1>
        <p className="text-lg text-gray-800 mb-6  text-center">Whether you want to get organized, keep your personal life on track, or boost workspalce productivity, Evernote has the <br /> right plan for you.
        </p>
        <div className="flex flex-row gap-5 container items-center justify-around text-start w-full h-[80vh]">
          <div className="card p-6 rounded-lg w-1/3 border-2 border-yellow-300">
            <h2 className="text-2xl font-bold">Free </h2>
            <h2 className="text-2xl font-bold mb-4">$0</h2>
            <p className="text-lg font-medium mb-4">capture idea and find them quickly</p>
            <div className="list-disc list-inside mb-4 ">
              <p className="flex gap-2 m-2"><BadgeCheck />sync unlimited devices</p>
              <p className="flex gap-2 m-2"><BadgeCheck />10GB monthly uploads</p>
              <p className="flex gap-2 m-2"><BadgeCheck />200 MB Max. note size</p>
              <p className="flex gap-2 m-2"><BadgeCheck />customize Home dashbord and access extra widgets</p>
              <p className="flex gap-2 m-2"><BadgeCheck />connect primary Google Calender account</p>
              <p className="flex gap-2 m-2"><BadgeCheck />Add due dates, note reminders and notifictaion to <br /> your task</p>
            </div>
            <button className="flex gap-1 text-gray-800 px-6 py-3  border-2 border-yellow-300 rounded-md font-medium hover:bg-gray-200 bg-white" >
              Get Started <MoveRight />
            </button>
          </div>
          <div className="card p-6 rounded-lg shadow-md w-1/3" style={{ backgroundColor: "#043873" }}>
            <h2 className="text-2xl font-bold mt-6 pt-6 text-white" >Person </h2>
            <h2 className="text-2xl font-bold mb-4 text-yellow-300">$11.99</h2>
            <p className="text-lg font-medium mb-4 text-white">keep home and family on track</p>
            <div className="list-disc list-inside mb-4 text-white ">
              <p className="flex gap-2 m-2"><BadgeCheck />sync unlimited devices</p>
              <p className="flex gap-2 m-2"><BadgeCheck />10GB monthly uploads</p>
              <p className="flex gap-2 m-2"><BadgeCheck />200 MB Max. note size</p>
              <p className="flex gap-2 m-2"><BadgeCheck />customize Home dashbord and access extra widgets</p>
              <p className="flex gap-2 m-2"><BadgeCheck />connect primary Google Calender account</p>
              <p className="flex gap-2 m-2"><BadgeCheck />Add due dates, note reminders and notifictaion to <br /> your task</p>
            </div>
            <button className="flex gap-1 text-white px-6 py-3 mb-6 pb-6 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Get Started <MoveRight />
            </button>
          </div>
          <div className="card p-6 rounded-lg w-1/3 border-2 border-yellow-300">
            <h2 className="text-2xl font-bold">Organization </h2>
            <h2 className="text-2xl font-bold mb-4">$49.99</h2>
            <p className="text-lg font-medium mb-4">capture idea and find them quickly</p>
            <div className="list-disc list-inside mb-4 ">
              <p className="flex gap-2 m-2"><BadgeCheck />sync unlimited devices</p>
              <p className="flex gap-2 m-2"><BadgeCheck />10GB monthly uploads</p>
              <p className="flex gap-2 m-2"><BadgeCheck />200 MB Max. note size</p>
              <p className="flex gap-2 m-2"><BadgeCheck />customize Home dashbord and access extra widgets</p>
              <p className="flex gap-2 m-2"><BadgeCheck />connect primary Google Calender account</p>
              <p className="flex gap-2 m-2"><BadgeCheck />Add due dates, note reminders and notifictaion to <br /> your task</p>
            </div>
            <button className="flex gap-1 text-gray-800 px-6 py-3  border-2 border-yellow-300 rounded-md font-medium hover:bg-gray-200 bg-white" >
              Get Started <MoveRight />
            </button>
          </div>
        </div>
      </div>
      <br /><br />
      {/* section 6 */}

      <div className="w-full h-[50vh] flex items-center justify-center mt-6" style={{ backgroundColor: "#043873" }}>
        <div className="container mx-auto py-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Your Work, everywhere you are </h1>
          <p className="text-lg mb-6">access your note from your computer ,phone or table by synchronizing with various service, including Google Drive and Dropbox and <br /> OnDrive. The app is available on windows, Mac, and mobile devices. </p>
          <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200 mx-auto" style={{ backgroundColor: "#4f9cf9" }}>
            Try WhiteSpace Free <MoveRight />
          </button>
        </div>
        <div>
          <img src={Section6} alt="Hero Image" className=" h-96 c max-w-2xl" />
        </div>
      </div>

      {/* section 7 */}

      <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]">

        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Work Toggether </h1>
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Management</p>
          <p className="text-lg text-gray-800">With Whitespace and share your note colleauges and collaborators on them. <br /> You can also publish a note to the internet and share the URL with others</p>
          <br />
          <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
            Read more <MoveRight />
          </button>
        </div>
        <div>
          <img src={Section7} alt="Hero Image" className="w-lvw h-auto max-w-2xl" />
        </div>
      </div>
      {/* section 8 */}

      <div>
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 text-center">Our Sponsors</h1>
          <div className="flex flex-row gap-5 container items-center justify-around text-start w-full h-[30vh]">
            <img src={apple} alt="sponsor 1" className="h-20" />
            <img src={microsoft} alt="sponsor 3" className="h-20" />
            <img src={slck} alt="sponsor 4" className="h-20" />
            <img src={google} alt="sponsor 2" className="h-20" />
          </div>
        </div>
      </div>

      {/* section 9 */}
      <div className="hero-section flex flex-row items-center justify-around text-start h-[80vh]" style={{ backgroundColor: "#043873" }}>
        <div>
          <img src={Section8} alt="Hero Image" className="h-96 max-w-3xl" />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Work with Your </h1>
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Favorite Apps using </p>
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">whitespace </p>
          <p className="text-lg text-white">Whitespace and share your note colleauges and collaborators on them. <br /> You can also publish a note to the internet and share the URL with others</p>
          <br />
          <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
            Read more <MoveRight />
          </button>
        </div>

      </div>

      {/* section 10 */}

      <div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 mt-6 text-center">What clients say </h1>
        <div className="flex flex-row gap-5 container items-center justify-around text-start w-full">
          <div className="card p-6 rounded-lg shadow-md w-1/3">
            <p className="text-9xl ">"</p>
            <p className="text-lg font-medium mb-4 " >"Whitespace has transformed the way our team collaborates and manages projects. The intuitive interface and powerful features have significantly improved our productivity and communication."</p>
            <hr />
            <div className="flex items-center gap-5 justify-around">
              <div className="rounded-full overflow-hidden w-20 h-20">
                <img src={person} alt="sponsor 1" className="h-20" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mt-6 pt-6 " >John Doe</h2>
                <p className="text-lg font-medium mb-4 ">Head of  Talent Acquisition, north america</p>
              </div>
            </div>
          </div>


          <div className="card p-6 rounded-lg shadow-md w-1/3" style={{ backgroundColor: "#4f9cf9" }}>
            <p className="text-9xl ">"</p>
            <p className="text-lg font-medium mb-4 " >"Whitespace has transformed the way our team collaborates and manages projects. The intuitive interface and powerful features have significantly improved our productivity and communication."</p>
            <hr />
            <div className="flex items-center gap-5 justify-around">
              <div className="rounded-full overflow-hidden w-20 h-20">
                <img src={person} alt="sponsor 1" className="h-20" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mt-6 pt-6 " >John Doe</h2>
                <p className="text-lg font-medium mb-4 ">Head of  Talent Acquisition, north america</p>
              </div>
            </div>
          </div>
          <div className="card p-6 rounded-lg shadow-md w-1/3" style={{ backgroundColor: "#4f9cf9" }}>
            <p className="text-9xl ">"</p>
            <p className="text-lg font-medium mb-4 " >"Whitespace has transformed the way our team collaborates and manages projects. The intuitive interface and powerful features have significantly improved our productivity and communication."</p>
            <hr />
            <div className="flex items-center gap-5 justify-around">
              <div className="rounded-full overflow-hidden w-20 h-20">
                <img src={person} alt="sponsor 1" className="h-20" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mt-6 pt-6 " >John Doe</h2>
                <p className="text-lg font-medium mb-4 ">Head of  Talent Acquisition, north america</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <br />
      {/* footer  */}

      <div className="w-full h-full flex items-center justify-center mt-6" style={{ backgroundColor: "#043873" }}>
        <div className="container mx-auto py-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Try Whitepace</h1>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Today</h1>
          <p className="text-lg mb-6">Get Start For free. </p>
          <p className="text-lg mb-6">And your whole team as your  needs grow. </p>
          <button className="flex gap-1 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-200 mx-auto" style={{ backgroundColor: "#4f9cf9" }}>
            Try WhiteSpace Free <MoveRight />
          </button>
          <p className="text-lg mb-6 mt-6">Our Big Team? Contact sales </p>

          <div className="flex flex-row gap-5 items- justify-center text-center w-auto ">
            <img src={appleWhite} alt="sponsor 1" className="h-20" />
            <img src={microsoftWhite} alt="sponsor 3" className="h-20" />
            <img src={adroind} alt="sponsor 4" className="h-20" />

          </div>
        </div>

        <br /><br />

        {/* footer */}

      </div>
      <div className="h-full" style={{ backgroundColor: "#043873" }}>
        <div className="w-full h-48 flex items-center justify-around gap-5 text-white">
          <div>
            <p className="text-white text-xl font-bold p-1">WhiteSpace</p>
            <p>White was create for</p>
            <p>the new ways we live and</p>
            <p>Work. We make a better </p>
            <p>workspace around the  world</p>
          </div>
          <div>
            <p className="text-white text-xl font-bold p-1">Product</p>
            <p className="text-yellow-300">Overview</p>
            <p>Pricing</p>
            <p>Customer Stories</p>
          </div>
          <div>
            <p className="text-white text-xl font-bold p-1">Resources</p>
            <p>Blog</p>
            <p>Guides & tutorials</p>
            <p>Help center</p>
          </div>
          <div>
            <p className="text-white text-xl font-bold p-1">Company</p>
            <p>About us</p>
            <p>careers</p>
            <p>Media kit</p>
          </div>
          <div>
            <p className="text-white text-xl font-bold p-1">Try it Today</p>
            <p>Get Started for free. Add your </p>
            <p>Whole teams as your needs grow. </p>
            <button className="flex gap-1 text-white px-6 py-3 mt-3 rounded-md font-medium hover:bg-gray-200" style={{ backgroundColor: "#4f9cf9" }}>
              Start Today <MoveRight />
            </button>
          </div>

        </div>
        <hr />
        <div className=" text-white flex items-center justify-around p-4">

          <div>
            <div className="flex items-center gap-6 text-white text-lg  md:flex lg:flex">
              <p className="flex justify-center"><Globe className="pt-2" /> English<ChevronDown className="pt-2" />  </p>
              <p className="flex justify-center">term & Privacy </p>
              <p className="flex justify-center">Security  </p>
              <p className="flex justify-center">Status </p>
              <p className="flex justify-center"><Copyright className="pt-2" /> 2021 whitepace LLC. </p>
            </div>
          </div>
          <div className="flex items-center gap-4">

            <p><Facebook /></p>
            <p><Twitter /></p>
            <p><Linkedin /></p>
          </div>
        </div>
      </div>
    </>
  )
}
