
type GreetingProps = {
  name: string;
};

function Greeting({ name }: GreetingProps) {
  return (
    <div>HELLO {name}</div>
  )
}

export default Greeting