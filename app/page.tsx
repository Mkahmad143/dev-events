import EventCards from "@/Components/Layout/EventCards";
import ExploreButton from "@/Components/Ui/ExploreButton";
import { events } from "@/lib/constants";

const page = () => {
  return (
    <>
      <h1 className=" text-center">
        The Hub For Every Dev <br />
        Events You Can't Miss
      </h1>
      <p className=" text-center mt-5">
        Hakathons, Meetups, Workshops, and more! All in One Place
      </p>
      <ExploreButton />

      <div className="mt-20  space-y-7">
        <h3>Featured Events</h3>
        <ul className="events list-none">
          {events.map((event) => (
            <li key={event.title}>
              <EventCards {...event} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default page;
