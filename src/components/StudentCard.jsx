import { DoorOpen } from "lucide-react";

function StudentCard(props) {
    return(
        <div className="rounded-xl border border-black/30 p-5 text-center flex flex-col">
            <img className="rounded-full border border-gray-200 w-auto h-full object-cover shadow-red-400/50 shadow-lg transition-transform duration-300 hover:scale-110" src={props.studentImg}/>
            <div className=" ">
                <br />
                <h3 className="font-bold text-xl">{props.name}</h3>
                <span className="font-extralight">{props.email}</span>
                <p className="font-semibold">{props.course}</p>
                <button className="rounded-xl border w-20 bg-green-900 text-amber-50 ">{props.status}</button><DoorOpen />
            </div>
        </div>
    )
}

export default StudentCard;