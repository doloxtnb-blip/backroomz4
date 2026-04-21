export interface Lesson {
  title: string;
  content: string;
  steps?: string[];
  examples?: string[];
  mistakes?: string[];
}

export interface Module {
  id: string;
  title: string;
  objectives: string[];
  lessons: Lesson[];
  exercise: string;
}

export const courseData: Module[] = [
  {
    id: "intro-hook",
    title: "Phase 0: The Method Remains",
    objectives: [
      "Understand why Sora is only one tool in a larger toolkit.",
      "Recognize the power of 'The Method' over specific platforms.",
      "Adopt the mindset of a 'Lost Footage' archivist."
    ],
    lessons: [
      {
        title: "Sora is Gone, but the Method Isn't",
        content: "Everyone panicked when Sora was delayed or restricted. They shouldn't have. The tool is just a brush; the Realism Method is the hand that guides it. Whether you use Runway, Kling, or Luma, the principles of human error and optical physics remain identical.",
        steps: [
          "Forget about 4K or 8K sharpening.",
          "Think about 'The Archive' - how would this look if found on a dusty shelf?",
          "Focus on prompt architecture, not just setting 'High Quality' toggles."
        ]
      }
    ],
    exercise: "Find a 'cinematic' AI video and list 3 reasons why it feels artificial (e.g., lighting is too balanced, skin is too smooth)."
  },
  {
    id: "core-principles",
    title: "Phase 1: Foundations of the Uncanny",
    objectives: [
      "Learn why low quality is the ultimate proof of reality.",
      "Master the 'Amateur Eye' framing technique.",
      "Understand the 'Less Control = More Real' paradox."
    ],
    lessons: [
      {
        title: "The Beauty of Low Quality",
        content: "High resolution triggers the 'Uncanny Valley' of repulsion. Low resolution/VHS grain triggers the 'Memory' side of the brain. If a video looks a bit messy, the human brain fills in the gaps with reality.",
        steps: [
          "Intentionally prompt for 'sensor noise' and 'grain'.",
          "Use 'washed out colors' to simulate cheap 90s glass lenses.",
          "Simulate 'low bitrate' artifacts for that 2000s web leak feel."
        ]
      },
      {
        title: "Imperfect Framing",
        content: "Pro cinematographers follow the rule of thirds. Amateurs follow the 'Subject is broadly in the middle but a bit off' rule. Real footage is often slightly tilted or blocked by foreground objects.",
        steps: [
          "Prompt for 'handheld camera movement'.",
          "Describe subjects 'partially out of frame'.",
          "Incorporate 'accidental foreground obstacles' like a door frame or a person's shoulder."
        ],
        mistakes: [
          "Perfectly centered subjects.",
          "Smooth gimbal-like motion.",
          "Crisp, sharp backgrounds."
        ]
      }
    ],
    exercise: "Take a photo on your phone. Purposely tilt it 5 degrees and cut off the top of your friend's head. Notice how it instantly feels like a 'moment' rather than a 'photo'."
  },
  {
    id: "universal-formula",
    title: "Phase 2: The Universal Formula",
    objectives: [
      "Master the 8-point prompt structure.",
      "Learn to enforce 'Continuous Recording' constraints.",
      "Draft dialogue that sounds messy and real."
    ],
    lessons: [
      {
        title: "The 8-Point Formula",
        content: "Every 'Secret System' prompt follows this sequence: 1. Camera Style, 2. Recording Rule, 3. Camera Behavior, 4. Environment, 5. Characters, 6. Action, 7. Dialogue, 8. The Awkward Linger.",
        steps: [
          "Style: 'VHS 1995' or 'Early digital mini-DV'.",
          "Behavior: 'Shaky, breathing visible, tilted camera'.",
          "Action: Keep it mundane. Someone drinking water is more real than a dragon flying.",
          "Ending: 'The camera awkwardly lingers on a wall for 2 seconds after the action ends'."
        ],
        examples: [
          "VHS footage, single continuous take, handheld shaky cam. An empty basement with yellow wallpaper and flickering lights. A man walks slowly toward a corner, whispering 'is someone there?'. No cuts, awkward camera sway at the end."
        ]
      }
    ],
    exercise: "Write a prompt using all 8 points for a scene involving a 'Shape Factory' or 'Liminal Warehouse'."
  },
  {
    id: "platform-hacks",
    title: "Phase 3: Platform Adaptation",
    objectives: [
      "Adapt prompts for Kling, Runway, and Luma.",
      "Identify what each platform struggles with.",
      "Learn what words to prune for different AI models."
    ],
    lessons: [
      {
        title: "Severance & Kling Mastery",
        content: "Severance and Kling are highly literal. They handle 'handheld' well but often try to 'fix' your quality. You must fight the algorithm to keep it gritty.",
        steps: [
          "Add 'hyper-realistic' ONLY if it's accompanied by 'low quality VHS'.",
          "Kling responds well to 'shaky cam' in the middle of a prompt.",
          "Runway requires specific 'Film Grain' settings in the Gen-3 interface."
        ],
        mistakes: [
          "Giving too many complex tasks in one prompt.",
          "Ignoring the platform's 'Motion' slider (keep it at medium-high for handheld)."
        ]
      }
    ],
    exercise: "Identify one AI platform and list its 'personality' - does it like brightness? Does it struggle with many characters?"
  },
  {
    title: "Phase 4: Ready-to-Use Archive",
    id: "examples-archive",
    objectives: ["Study successful realism prompts.", "Analyze the structure of 'Viral' found footage."],
    lessons: [
      {
        title: "The Archive: High-Value Templates",
        content: "Use these as a base. Modify the environment to create your own 'unsettled' universe.",
        examples: [
          "Backrooms Gang: '1998 VHS camcorder, handheld, a group of teenagers explore a yellow-tinted infinite hallway, whispering and laughing nervously, fluorescent hum audio.'",
          "The Shape Factory: 'Experimental cctv footage, grainy, high angle, a conveyor belt moving abstract grey geometric shapes, no people, flickering lights, industrial machinery hum.'",
          "Subtle Horror: 'Found footage, shaky cam, someone looking under a bed in a dark room with a single flashlight beam, dust motes visible, heavy breathing, a small hand pulls back into the shadows quickly.'"
        ]
      }
    ],
    exercise: "Pick one example and change the character's main action to something completely mundane (e.g., tying a shoe)."
  },
  {
    id: "advanced-weirdness",
    title: "Phase 5: Advanced Uncanny Theory",
    objectives: [
      "Add 'Subtle Weirdness' without being obvious.",
      "Learn the art of tension without jumpscares.",
      "Build a viral brand using the Uncanny Style."
    ],
    lessons: [
      {
        title: "The Art of the Linger",
        content: "Reality doesn't have a director. In movies, the camera cuts when the action is over. In found footage, the camera stays on for a second too long. That 'extra second' creates massive dread.",
        steps: [
          "Prompt for 'camera continues to record after subject leaves'.",
          "Focus on 'mundane objects' that feel significant but aren't.",
          "Use 'unnatural silence' interrupted by a single distant floorboard creak."
        ]
      }
    ],
    exercise: "Plan a 15-second clip. The first 10 seconds has action. Describe what the camera does for the final 5 seconds of 'dead air'."
  }
];

export const promptGeneratorSystem = {
  title: "The Hidden Prompt Generator",
  template: "[STYLE] + [BEHAVIOR] + [SETTING] + [PEOPLE] + [TONE] + [ACTION] + [DIALOGUE]",
  variables: [
    { name: "Scene Type", options: ["Backrooms / Liminal", "Abandoned Suburban Home", "CCTV Parking Garage", "Nighttime Forest Path", "Fluorescent Office", "Overgrown Factory"] },
    { name: "Number of People", options: ["Lone figure", "Two friends", "Small group (3-4)", "Distant crowd", "No one (Empty)"] },
    { name: "Tone", options: ["Deeply unsettling", "Mundane & Boring", "Chaotic / Panicked", "Nostalgic / Melancholy", "Absurdist / Weird"] },
    { name: "Main Action", options: ["Walking slowly", "Searching for something", "Arguing in whispers", "Running away", "Staring at the camera", "Interacting with a strange object"] },
    { name: "Dialogue Style", options: ["Muffled whispers", "Overlapping shouting", "Heavy breathing only", "Casual slang", "Eerie silence", "Distortion / Glitchy voices"] }
  ],
  examples: [
    "1994 VHS Camcorder, handheld shaky cam, empty yellow-walled Backrooms, lone figure staring into a corner, deeply unsettling tone, heavy breathing only, continuous take no cuts.",
    "Early 2000s mini-DV, cameraman is running, overgrown abandoned factory, two friends searching for an exit, chaotic tone, overlapping shouting, camera drops at the end.",
    "CCTV grainy feed, fixed but slightly vibrating, dimly lit parking garage, small group standing still, melacholy tone, eerie silence, no cuts."
  ],
  checklist: [
    "Did I remove words like 'Epic', 'Stunning', or 'Cinematic'?",
    "Is the camera handheld/shaky?",
    "Does the recording feel 'continuous'?",
    "Is there a sense of 'amateur' framing?",
    "Does it look like it was 'found' rather than 'made'?"
  ]
};

export const capstoneProject = {
  title: "The Final Method: 'The Archive'",
  description: "You don't need Sora. You just needed the method. Prove it. Create a production brief for a found-footage clip that would go viral on 'Lost Tape' channels.",
  requirements: [
    "Platform Choice (Runway, Kling, etc. and WHY).",
    "Environment Detail (The mundane factor).",
    "Character Dynamics (Why they aren't 'acting').",
    "Camera Error (The specific technical flaw you'll simulate).",
    "The Linger (What happens when the action stops?).",
    "Final Method Prompt (Using the 8-Point Structure)."
  ]
};
