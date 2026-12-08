export const Intro = () => {
    const user = {
        userName: "Nwafor Blessing",
        age: 29 
    }

    const skills = ["HTML", "JavaScript", "CSS"]
    
    return (
        <div className= "bg-blue-300 border border-black/30 p-10 m-10 w-fit">
            <h3 className="font-bold text-2xl">{user.userName}</h3>
            <p>I am {user.age} years old</p>
            <p>My skills include {skills.join(", ")} and I am currently studying to add more.</p>
        </div>
        
    )
}
export default Intro;
