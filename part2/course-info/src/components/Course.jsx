const Course = ({ course }) => {
  const total = course.parts.reduce((acc, cont) => acc + cont.exercises, 0);
  return (
    <>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total total={total} />
    </>
  );
};

const Header = ({ course }) => {
  return <h1>{course}</h1>;
};

const Parts = (props) => {
  return (
    <p>
      {props.name} {props.exercises}
    </p>
  );
};

const Content = ({parts}) => {
  return (
    <div>
      {parts.map((part)=> <Parts name={part.name} exercises={part.exercises} key={part.id} />)}
      
    </div>
  );
};

const Total = ({ total }) => {
  return <strong>total of exercises {total}</strong>;
};

export default Course
