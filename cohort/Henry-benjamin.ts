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
    "become a full stack web development",
    "I want to master VA and customer services as my soft skills",
  ],
  githubUrl: "https://github.com/Henry-benjamin",
};

function introduceMember(member: CohortMember): string {
  const goalsText = member.goals.join(" and ");
  const githubText = member.githubUrl ? `(${member.githubUrl})` : " ";

  return `Hi, I'm ${member.name} from ${member.location} and my Github link is: ${githubText}, and my Goals are to ${goalsText}`;
}

console.log(introduceMember(myProfile));
