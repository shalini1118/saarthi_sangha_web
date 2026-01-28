
interface Interpretation {
  level: string;
  description: string;
  color: string; // Add a color for visual feedback
  percentageScore?: number; // Optional for scores that can be converted to percentage
}

export function interpretGad7Score(score: number): Interpretation {
  if (score >= 15) {
    return {
      level: "Severe Anxiety",
      description: "Your score suggests that you may be experiencing symptoms of severe anxiety. It is highly recommended to speak with a doctor or mental health professional to discuss your symptoms and potential treatment options.",
      color: "text-red-500", // High alert color
    };
  }
  if (score >= 10) {
    return {
      level: "Moderate Anxiety",
      description: "Your score indicates that you may be experiencing moderate anxiety symptoms. This can impact your daily life. Speaking with a healthcare professional could be beneficial to find effective coping strategies.",
      color: "text-orange-500", // Caution color
    };
  }
  if (score >= 5) {
    return {
      level: "Mild Anxiety",
      description: "Your score suggests mild anxiety. While these symptoms may not be severely disruptive, it can be helpful to monitor them and practice self-care strategies like mindfulness, exercise, and ensuring you get enough sleep.",
      color: "text-yellow-500", // Awareness color
    };
  }
  return {
    level: "Minimal Anxiety",
    description: "Your score is in the minimal anxiety range. This suggests you are likely not experiencing significant symptoms of anxiety. Continue to practice healthy habits to maintain your well-being.",
    color: "text-green-500", // Reassuring color
  };
}


export function interpretPhq9Score(score: number): Interpretation {
  if (score >= 20) {
    return {
      level: "Severe Depression",
      description: "Your score indicates severe symptoms. It is very important to talk to a healthcare professional as soon as possible. Help is available and effective.",
      color: "text-red-600",
    };
  }
  if (score >= 15) {
    return {
      level: "Moderately Severe Depression",
      description: "Your score suggests moderately severe symptoms that likely affect your daily life. Professional help is strongly recommended to manage these symptoms.",
      color: "text-red-500",
    };
  }
  if (score >= 10) {
    return {
      level: "Moderate Depression",
      description: "Your score indicates moderate symptoms. It would be a good idea to discuss these feelings with a doctor or mental health professional to explore support options.",
      color: "text-orange-500",
    };
  }
  if (score >= 5) {
    return {
      level: "Mild Depression",
      description: "Your score suggests mild symptoms of depression. Monitoring your mood and incorporating self-care practices can be helpful. If symptoms persist, consider talking to a professional.",
      color: "text-yellow-500",
    };
  }
  // This covers scores from 0-4
  return {
    level: "Minimal Depression",
    description: "Your score is in the minimal range, which suggests you are unlikely to be experiencing significant depressive symptoms. Continue to engage in healthy habits.",
    color: "text-green-500",
  };
}

// export function interpretWho5Score(score: number)
// // : Interpretation & { rawScore: number; percentageScore: number }
//  {
//   // const percentageScore = score * 4;

//   if (score < 13) {
//     return {
//       rawScore: score,
//       // percentageScore,
//       level: "Poor Well-Being",
//       description: "Your score is below the suggested cut-off for good well-being. This may indicate low mood or depressive symptoms. It is recommended to discuss these feelings with a doctor or mental health professional for further assessment.",
//       color: "text-yellow-500",
//     };
//   } else {
//     return {
//       rawScore: score,
//       // percentageScore,
//       level: "Good Well-Being",
//       description: "Your score suggests a positive level of emotional well-being over the past two weeks. This is a great sign! Continue to nurture your mental health.",
//       color: "text-green-500",
//     };
//   }
// }


export function interpretWho5Score(score: number): Interpretation & { rawScore: number; percentageScore: number } {
  console.log("Interpreting WHO-5 score:", score);
  const percentageScore = Math.round((score / 25) * 100); // Convert to percentage (0-100 scale)
  
  if (score <= 12) {
    return {
      rawScore: score,
      percentageScore,
      level: "Poor Well-Being",
      description: "Your score indicates significant distress and poor well-being. This suggests likely clinical depression. We strongly recommend consulting a mental health professional for further evaluation and support.",
      color: "text-red-500",
    };
  } else if (score >= 13 && score <= 17) {
    return {
      rawScore: score,
      percentageScore,
      level: "Mild Well-Being Issues",
      description: "Your score suggests some difficulties with well-being. While not severe, you may benefit from self-care strategies or speaking with a healthcare provider about your mental health.",
      color: "text-yellow-500",
    };
  } else if (score >= 18 && score <= 24) {
    return {
      rawScore: score,
      percentageScore,
      level: "Moderate Well-Being",
      description: "Your well-being is generally good, though there may be occasional challenges. Consider mindfulness practices or activities that boost your mood to maintain your mental health.",
      color: "text-blue-500",
    };
  } else {
    return {
      rawScore: score,
      percentageScore,
      level: "Excellent Well-Being",
      description: "Your score indicates optimal emotional well-being. You're managing life's challenges well. Continue the positive habits that support your mental health.",
      color: "text-green-500",
    };
  }
}