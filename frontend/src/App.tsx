
import './App.css'
import teams from './CollegeBasketballTeams.json';

type TeamType = {
  tid: number;
  cid: number;
  did: number;
  school: string;
  name: string;
  abbrev: string;
  pop: number;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
}

type TeamsFile = {
  teams: TeamType[];
};

function Welcome(){
  return <h1>March Madness Teams</h1>
}

function Team({ school, name, city, state }: TeamType) {
  return (
    <>
      <h2>{school}</h2>
      <h3>{name}</h3>
      <h3>
        {city}, {state}
      </h3>
      <br />
    </>
  );
}

function TeamList() {
  const data = teams as TeamsFile;

  return (
    <>
      {data.teams.map((singleTeam) => (
        <Team key={singleTeam.tid} {...singleTeam} />
      ))}
    </>
  );
}

function App() {

  return (
    <>
      <Welcome/>
      <TeamList/>
    </>
  )
}

export default App
