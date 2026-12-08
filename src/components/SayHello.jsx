
/* // using function declaration
export default function SayHello(){
  return(
    <div>
      <h1>Welcome to the XYZ App</h1>
      <p>This is an app built using react for practice.</p>
    </div>
  )
} */

// Using arrow func
// export const SayHello=()=>{ // Named export
const SayHello=()=>{
  return(
    <>
      <div className="h-60 w-screen bg-cover bg-center" style={{
          backgroundImage: "url('/src/assets/hero.png')",
        }}>
        <h1>Welcome to the XYZ App</h1>
        <p>This is an app built using react for practice.</p>
      </div>
    </>
  )
}

export default SayHello; // Default export