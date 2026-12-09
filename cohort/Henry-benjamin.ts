interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const myProfile: CohortMember = {
  name: "Henry Benjamin",
  location: "Kenya",
  goals: [
    "become a full-stack web developer",
    "develop strong virtual assistant and customer service skills",
  ],
  githubUrl: "https://github.com/Henry-benjamin",
};

function introduce(member: CohortMember): string {
  const goalsText = member.goals.join(" and ");

  const githubText = member.githubUrl
    ? `; my GitHub profile is ${member.githubUrl}`
    : "";

  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${goalsText}${githubText}.`;
}

console.log(introduce(myProfile));
