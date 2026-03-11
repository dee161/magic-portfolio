// "use client";

// import { useEffect, useState } from "react";
// import { Text } from "@once-ui-system/core";

// type Thought = {
//   q: string;
//   a: string;
// };

// export const ThoughtAPI = () => {
//   const [thought, setThought] = useState<Thought | null>(null);

//   useEffect(() => {
//     const fetchThought = async () => {
//       try {
//         const res = await fetch("https://zenquotes.io/api/random");
//         console.log("res", res);
//         const data = await res.json();
//         setThought(data[0]);
//       } catch (error) {
//         console.error("Thought fetch error:", error);
//       }
//     };

//     fetchThought();
//     const interval = setInterval(fetchThought, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   if (!thought) return <Text>Loading thought...</Text>;

//   return (
//     <Text marginRight="4" onBackground="brand-medium">
//       💭 {thought.q} — {thought.a}
//     </Text>
//   );
// };
"use client";

import { useEffect, useState } from "react";
import { Text } from "@once-ui-system/core";

const thoughts = [
  "Code is like humor. When you have to explain it, it's bad.",
  "First solve the problem, then write the code.",
  "Experience is the name everyone gives to their mistakes.",
  "Simplicity is the soul of efficiency.",
  "Before software can be reusable it first has to be usable.",
  "Make it work, make it right, make it fast.",
  "Programs must be written for people to read.",
  "Fix the cause, not the symptom."
];

export const ThoughtAPI = () => {
  const [thought, setThought] = useState("");

  useEffect(() => {
    const changeThought = () => {
      const random = thoughts[Math.floor(Math.random() * thoughts.length)];
      setThought(random);
    };

    changeThought();

    const interval = setInterval(changeThought, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Text marginRight="4" onBackground="brand-medium">
      💭 {thought}
    </Text>
  );
};