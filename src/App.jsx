import ButtonSmall from './components/ButtonSmall';
import ProductCard from './components/ProductCard';
import SayHello from './components/SayHello';
import Intro from './components/Intro';
import AddTwo from './components/AddTwo'
import ItemCard from './components/ItemCard'
import ProductList from './components/ProductList';
import StudentList from './components/StudentList';
import CourseList from './components/CourseList';

function App() {

  return (
    <>
      <SayHello />
      <Intro/>
      <ProductCard/>
      <ButtonSmall />
      <AddTwo />
      <ItemCard />
      <ProductList />
      <StudentList />
      <CourseList />
    </>
  )
}

export default App
