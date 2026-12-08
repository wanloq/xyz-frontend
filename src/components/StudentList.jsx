import StudentCard from "./StudentCard";

function StudentList() {
    return (
        <>
            <div className="">
                <div className="flex flex-col justify-between text-center">
                    <h2 className="font-bold text-4xl">Our Students</h2>
                    <p>Find Everyone we have here!</p>
                </div>
                <div className="grid grid-cols-3 gap-5 justify-between m-10">
                    <StudentCard 
                    studentImg = "/assets/img/portrait-young-smiling-man.jpg"
                    name= "Mark Murkins"
                    email= "mcmurkins@gmail.com"
                    course= "React"
                    status= "Inactive"
                    />
                    <StudentCard 
                    studentImg = "/assets/img/IMG_0011.JPG"
                    name= "Mary Faggot"
                    email= "mfpretty@gmail.com"
                    course= "Python"
                    status= "Active"
                    />
                    <StudentCard 
                    studentImg = "/assets/img/casual-young-african-man-smiling-isolated-white.jpg"
                    name= "Gregory Finn"
                    email= "bluefinn@gmail.com"
                    course= "React"
                    status= "Active"
                    />
                </div>
            </div>
        </>
    )
}

export default StudentList;


