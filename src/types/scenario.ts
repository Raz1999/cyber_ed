export type ChapterId = 'messages' | 'phone' | 'shopping' | 'people';

export type RuleId = 'stop' | 'code' | 'callback' | 'link' | 'pay' | 'ask';

export type Channel = 'sms' | 'whatsapp' | 'email' | 'web' | 'social' | 'sign' | 'call';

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
  /** A frightening pop-up window. */
  alarm?: boolean;
}

export type Stage = 1 | 2 | 3;

interface BaseScenario {
  id: string;
  /** 1 warm-up, 2 investigation, 3 showdown */
  stage: Stage;
  title: string;
  /** The golden rule this scenario teaches. */
  rule: RuleId;
  /** One thing to remember, shown after answering. */
  tip: string;
}

/** Find every warning sign in a message. */
export interface SpotScenario extends BaseScenario {
  type: 'spot';
  message: Message;
  /** Shown after tapping a harmless part. */
  hint: string;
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
  /** What appears on the phone, if anything. */
  message?: Message;
  task: string;
  options: ChoiceOption[];
}

/** Sort short items, one at a time, into two groups. */
export interface SortScenario extends BaseScenario {
  type: 'sort';
  task: string;
  yes: string;
  no: string;
  items: { text: string; answer: boolean; why: string }[];
}

/** A conversation with the scammer; each line uses a named manipulation tactic. */
export interface DialogScenario extends BaseScenario {
  type: 'dialog';
  channel: 'call' | 'whatsapp';
  caller: string;
  intro: string;
  steps: { says: string; tactic: string; options: ChoiceOption[] }[];
  ending: string;
}

export type Scenario =
  | SpotScenario
  | VerdictScenario
  | ChoiceScenario
  | SortScenario
  | DialogScenario;

/** Best result so far. first = no mistakes, second = a few, missed = needs practice. */
export type Outcome = 'first' | 'second' | 'missed';

export interface Result {
  outcome: Outcome;
  /** Explanation shown at the end of the question. */
  text: string;
}
