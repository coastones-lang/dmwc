type IntroScreenProps = {
  onStart: () => void;
};

export const IntroScreen = ({ onStart }: IntroScreenProps) => {
  return (
    <section className="intro">
      <p className="eyebrow">明代权局 · 角色测评</p>
      <h1 className="intro__title">你是《大明王朝1566》中的哪个角色</h1>
      <p className="intro__subtitle">
        面向看过本剧的观众设计。25 道情景题，带你走进朝堂、权局与人心。
      </p>
      <div className="intro__meta">
        <span>共 25 题</span>
        <span>预计 3-5 分钟</span>
      </div>
      <button className="button button--primary intro__button" onClick={onStart}>
        开始测评
      </button>
    </section>
  );
};
