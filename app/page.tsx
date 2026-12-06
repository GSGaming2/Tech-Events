import ExploreBtn from "@/components/ExploreBtn0";
import {events} from "@/lib/constants";
import EventCard from "@/components/EventCard";

const home = () => {
    console.log("anything  in next.js")
    return (
       <section>
           <h1 className="text-center">The Hub For Every Dev <br /> Events you cant Miss</h1>
           <p className="text-center mt-5">Hackathons, meetups and conferences, all in one place</p>

           <ExploreBtn />

           <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

               <ul className='events'>
                   {events.map((event) => (
                       <li key={event.title}>
                           <EventCard {...event} />
                       </li>
                   ))}
               </ul>
           </div>
       </section>
    )
}
export default home
