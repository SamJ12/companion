// Each key is [seconds, finger shape, outward, height, forward, yaw,
// elevation, palm roll]. Translation is in arm lengths from the shoulders.
// Angles are in degrees. The same paths work on the opposite side.
export const phrases={
  illustrate:{title:'Point into the other palm',both:true,cue:/\b(let me show you|step by step|walk you through|how (this|it) works|on (the|my) list|break it down|first step|schritt für schritt|ich zeig(e)? dir|so geht das)\b/i,
    keys:[
      [0,'rest',.28,-.35,.4,-32,7,-72],
      [.70,'one',.26,-.006,.415,-59,-13,-115],
      [1.18,'point',.21,-.055,.565,-69,-44,-127],
      [1.66,'point',.16,.065,.51,-67,-21,-119],
      [2.09,'point',.22,-.065,.585,-70,-45,-128],
      [2.54,'silk',.20,-.009,.47,-63,1,-101],
      [3.15,'cup',.36,-.17,.52,-23,18,-50],
      [3.73,'rest',.27,-.32,.42,-19,7,-55]
    ],
    support:[
      [0,'rest',.27,-.41,.4,-24,10,-55],
      [.67,'cup',.24,-.31,.49,-53,8,-22],
      [1.18,'flat',.20,-.33,.51,-62,6,-14],
      [1.66,'silk',.21,-.307,.515,-61,9,-14],
      [2.09,'flat',.19,-.344,.53,-62,6,-16],
      [2.54,'silk',.215,-.33,.5,-58,9,-20],
      [3.15,'silk',.39,-.27,.48,-15,14,-20],
      [3.73,'rest',.34,-.4,.42,-9,3,-47]
    ]},
  drive:{title:'Encouraging fist pump',cue:/\b(you (can do|got) (this|it)|we can do (this|it)|let.s (do this|go)|don.t give up|(make|raise|pump) (a|my|your) fist|keep (going|pushing)|go for it|you.ve got this|stay strong|du schaffst das|gib nicht auf|wir schaffen das)\b/i,
    keys:[
      [0,'rest',.28,-.45,.42,-27,4,-66],
      [.56,'firm',.40,-.12,.43,-22,47,-70],
      [.92,'fist',.46,.13,.34,-15,66,-44],
      [1.32,'fist',.37,-.10,.4,-34,51,-51],
      [1.62,'firm',.36,-.055,.43,-29,52,-63],
      [2.28,'cup',.28,-.29,.49,-31,17,-31],
      [2.87,'silk',.33,-.37,.46,-12,9,-25]
    ]},
  here:{title:'Point down · right here',cue:/\b(right (here|there|now)|down (here|there|below)|point (down|at the ground)|on the ground|this spot|genau (hier|da|jetzt)|da unten)\b/i,
    keys:[
      [0,'rest',.31,-.34,.42,-19,10,-97],
      [.65,'point',.34,-.13,.53,-24,-21,-117],
      [1.03,'point',.30,-.31,.59,-8,-57,-132],
      [1.45,'point',.32,-.245,.56,-13,-50,-122],
      [1.81,'one',.30,-.33,.58,-9,-57,-135],
      [2.54,'drape',.23,-.29,.46,-30,-16,-113]
    ]},
  exact:{title:'Precision pinch',cue:/\b(exactly|precisely|specifically|the key|that.s the point|specific detail|ganz genau|punktgenau)\b/i,
    keys:[
      [0,'cup',.26,-.33,.46,-29,26,-67],
      [.63,'silk',.38,.015,.47,-9,48,-113],
      [1.04,'pinch',.395,.064,.47,4,68,-147],
      [1.46,'pinch',.425,-.04,.53,-4,56,-144],
      [1.88,'pinch',.40,.017,.50,6,65,-146],
      [2.55,'silk',.46,-.13,.48,5,21,-45],
      [3.04,'rest',.34,-.31,.43,-21,6,-55]
    ]},
  gather:{title:'Gather fingertips, then open',cue:/\b(what (do|did) you mean|how (is|does) that|what on earth|come on|seriously|what the heck|what are you saying|ma dai|ma che|was meinst du|im ernst)\b/i,
    keys:[
      [0,'cup',.26,-.37,.42,-27,11,-37],
      [.66,'gathered',.24,-.125,.43,-26,48,-50],
      [1.05,'gathered',.37,.036,.51,-8,68,-76],
      [1.43,'gathered',.33,-.112,.55,-13,48,-62],
      [1.78,'gathered',.36,-.024,.52,-17,60,-71],
      [2.41,'fan',.49,-.13,.47,13,16,-14],
      [3.16,'silk',.36,-.34,.48,-15,13,-21]
    ]},
  flourish:{title:'Wrist flourish',cue:/\b(wrist flourish|fabulous|gorgeous|obviously|of course|love that|beautiful|darling|stunning|elegant|ganz klar|wunderschön|natürlich)\b/i,
    keys:[
      [0,'rest',.19,-.37,.42,-56,6,-75],
      [.72,'drape',.27,-.11,.41,-60,-8,-130],
      [1.16,'silk',.40,.07,.37,-24,36,-132],
      [1.55,'fan',.53,.08,.34,31,43,-85],
      [1.98,'silk',.57,-.04,.35,46,16,-26],
      [2.58,'drape',.46,-.17,.40,24,-3,-47],
      [3.09,'rest',.31,-.31,.46,-20,1,-65]
    ]},
  tiny:{title:'Just a little',cue:/\b(tiny|little bit|a bit|a touch|slightly|small (step|detail|amount)|ein bisschen|ganz wenig)\b/i,
    keys:[
      [0,'rest',.3,-.4,.4,-35,16,-69],
      [.71,'cup',.36,-.02,.46,-19,36,-117],
      [1.13,'small',.37,.035,.5,7,65,-147],
      [1.62,'small',.34,.025,.55,-6,57,-139],
      [2.17,'small',.36,-.018,.49,3,62,-145],
      [2.76,'rest',.31,-.27,.44,-28,5,-72]
    ]},
  thumb:{title:'Thumbs up',cue:/\b(thumbs? up|nice work|good (job|work)|well done|sounds good|great job|nailed it|gut gemacht|daumen hoch)\b/i,
    keys:[
      [0,'rest',.34,-.36,.42,-46,1,-79],
      [.65,'firm',.38,-.16,.5,-63,12,-82],
      [1.05,'thumb',.38,-.01,.56,-77,4,-90],
      [1.36,'thumb',.34,-.075,.59,-74,-4,-87],
      [1.84,'thumb',.37,-.04,.54,-69,5,-87],
      [2.49,'cup',.31,-.28,.45,-43,6,-60]
    ]},
  countUp:{title:'Count one, two, three',cue:/\b(three (things|reasons|options|steps|points|ways|ideas)|one,? two,? (and )?three|drei (punkte|dinge|schritte|gründe))\b/i,
    keys:[
      [0,'rest',.29,-.35,.43,-32,7,-82],
      [.74,'one',.37,.03,.43,-9,73,-140],
      [1.12,'one',.39,-.025,.5,-14,62,-143],
      [1.64,'two',.32,.065,.46,-8,76,-150],
      [2.03,'two',.30,.006,.48,-17,68,-147],
      [2.58,'three',.39,.075,.46,7,78,-161],
      [3.16,'three',.43,.04,.48,10,69,-150],
      [3.9,'silk',.40,-.22,.47,-2,21,-77]
    ]},
  quotes:{title:'Air quotes',both:true,cue:/\b(air quotes|so.called|quote.unquote|in quotes|supposedly|angeblich|sogenannt\w*)\b/i,
    keys:[
      [0,'rest',.37,-.35,.4,-12,19,-110],
      [.78,'two',.47,.07,.35,-5,78,-147],
      [1.04,'quote',.47,.04,.38,-10,69,-142],
      [1.30,'two',.46,.065,.36,-5,76,-145],
      [1.56,'quote',.48,.027,.39,-9,68,-143],
      [1.85,'two',.46,.052,.39,-8,73,-140],
      [2.43,'rest',.39,-.23,.42,-22,20,-85]
    ]},
  balance:{title:'Weigh two options',both:true,cue:/\b(on (one|the other) hand|either .{1,44} or|two (choices|options)|compared to|weigh|einerseits|andererseits|entweder|zwei möglichkeiten)\b/i,
    keys:[
      [0,'rest',.25,-.46,.44,-19,3,-49],
      [.83,'cup',.39,-.27,.52,6,9,-22],
      [1.29,'silk',.46,-.085,.46,17,21,-8],
      [2.07,'cup',.40,-.315,.47,-7,4,-24],
      [2.97,'silk',.44,-.13,.54,8,13,-9],
      [3.67,'rest',.32,-.30,.46,-21,10,-35]
    ]},
  settle:{title:'Easy · palms down',both:true,cue:/\b(take it easy|slow down|calm down|no rush|it.s (all right|okay)|take a breath|easy does it|ganz ruhig|keine eile)\b/i,
    keys:[
      [0,'rest',.25,-.35,.44,-15,10,-114],
      [.87,'silk',.32,-.13,.52,-16,8,-163],
      [1.44,'slice',.38,-.34,.58,-6,-10,-170],
      [1.96,'silk',.35,-.23,.55,-10,1,-166],
      [2.63,'silk',.4,-.37,.56,-7,-13,-160],
      [3.28,'rest',.31,-.44,.42,-15,-9,-128]
    ]},
  cut:{title:'Firm hand chop',cue:/\b(bottom line|no more|that.s enough|enough (of|already)|period(?=[.!])|no way|end of (story|discussion)|that.s final|schlus[s]? damit|es reicht)\b/i,
    keys:[
      [0,'cup',.25,-.31,.49,-15,28,-76],
      [.72,'slice',.38,.07,.43,-17,44,-86],
      [1.11,'slice',.26,-.22,.63,-8,4,-93],
      [1.53,'slice',.28,-.19,.61,-9,10,-88],
      [2.21,'rest',.26,-.32,.45,-24,2,-64]
    ]},
  dismiss:{title:'Brush it aside',cue:/\b(never mind|nevermind|forget it|doesn.t matter|whatever|let it go|egal|vergiss es)\b/i,
    keys:[
      [0,'rest',.18,-.34,.43,-42,15,-97],
      [.72,'drape',.24,-.07,.42,-43,35,-125],
      [1.07,'fan',.42,.07,.38,5,58,-148],
      [1.53,'silk',.55,-.03,.33,48,17,-137],
      [2.11,'drape',.43,-.23,.41,28,-12,-103],
      [2.61,'rest',.34,-.41,.4,-10,-12,-95]
    ]},
  frame:{title:'Shape an idea',both:true,cue:/\b(picture this|imagine|big picture|put together|looks like|shape of|in front of|stell dir vor|das ganze)\b/i,
    keys:[
      [0,'rest',.23,-.42,.43,-27,16,-69],
      [.87,'cup',.23,-.19,.54,-32,18,-87],
      [1.63,'fan',.46,-.016,.48,-22,32,-78],
      [2.25,'cup',.36,-.11,.55,-28,23,-90],
      [2.91,'silk',.38,-.23,.55,-16,7,-26],
      [3.53,'rest',.30,-.36,.48,-23,6,-48]
    ]},
  turn:{title:'Turn the palm to explain',cue:/\b(what i mean|it depends|for example|basically|so here|the way i|what if|zum beispiel|also eigentlich)\b/i,
    keys:[
      [0,'rest',.18,-.39,.38,-54,4,-73],
      [.77,'drape',.20,-.16,.4,-57,-8,-114],
      [1.37,'cup',.31,-.19,.51,-28,19,-56],
      [1.92,'silk',.45,-.16,.51,12,16,-17],
      [2.66,'cup',.33,-.28,.48,-21,11,-23],
      [3.23,'rest',.24,-.34,.43,-33,2,-60]
    ]},
  resolve:{title:'Gather into a fist',cue:/\b(determined|never give up|i will (win|do it|make it)|i can do (this|it)|make it happen|proud of|i believe in|stolz auf|ich schaffe)\b/i,
    keys:[
      [0,'rest',.21,-.37,.43,-28,10,-72],
      [.83,'fan',.34,-.095,.51,-18,28,-28],
      [1.46,'firm',.29,-.13,.47,-26,37,-49],
      [1.94,'fist',.18,-.11,.37,-57,41,-63],
      [2.49,'fist',.21,-.16,.39,-50,33,-57],
      [3.27,'rest',.31,-.29,.51,-24,14,-37]
    ]}
};
