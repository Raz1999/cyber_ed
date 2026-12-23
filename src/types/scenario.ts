export type ChapterId = 'messages' | 'phone' | 'shopping' | 'people';

export type RuleId = 'stop' | 'code' | 'callback' | 'link' | 'pay' | 'ask';

export type Channel = 'sms' | 'whatsapp' | 'email' | 'web' | 'social' | 'call';

export interface MessagePart {
  text: string;
  /** Set when this part is a warning sign: a short explanation of why. */
  flag?: string;
}

export interface Message {
  channel: Channel;
  sender: string;
  /** Set when the sender itself is a warning sign. */
  senderFlag?: string;
  parts: MessagePart[];
}

interface BaseScenario {
  id: string;
  title: string;
  /** The golden rule this scenario teaches. */
  rule: RuleId;
  /** One thing to remember, shown after answering. */
  tip: string;
}

/** Tap the part of the message that gives the scam away. */
export interface SpotScenario extends BaseScenario {
  type: 'spot';
  task: string;
  message: Message;
  missed: string;
}

/** Decide whether a message is a scam or genuine. */
export interface VerdictScenario extends BaseScenario {
  type: 'verdict';
  /** What the player knows before the message arrives. */
  context?: string;
  message: Message;
  isScam: boolean;
  explanation: string;
}

export interface ChoiceOption {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

/** Choose the safest reaction to a situation. */
export interface ChoiceScenario extends BaseScenario {
  type: 'choice';
  situation: string;
  task: string;
  options: ChoiceOption[];
}

export type Scenario = SpotScenario | VerdictScenario | ChoiceScenario;

/** Best result so far. first = right on the first try. */
export type Outcome = 'first' | 'second' | 'missed';

export interface Answer {
  isCorrect: boolean;
  feedback: string;
}
