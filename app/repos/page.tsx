import React from "react";
import { repos } from "../server/repos";

const Repos = async () => {
  const data = await repos();
  console.log(data);
  return (
    <div>
      {data.map((repo) => (
        <div key={repo.id}>
          <p>Name:{repo.name}</p>
          <p>FullName:{repo.full_name}</p>
          <p>Github Stars:{repo.stargazers_count}</p>
        </div>
      ))}
    </div>
  );
};

export default Repos;
