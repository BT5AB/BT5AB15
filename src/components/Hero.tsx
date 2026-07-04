import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">

      <div className="heroGlow"></div>

      <Image
        src="/logo.png"
        alt="BT5AB VIP"
        width={300}
        height={300}
        priority
        className="heroLogo"
      />

      <span className="heroBadge">
        ⭐ منصة تداول احترافية
      </span>

      <h1 className="heroTitle">
        BT5AB VIP
      </h1>

      <p className="heroText">
        انضم إلى مجتمع النخبة للحصول على إشارات تداول احترافية،
        إدارة رأس المال، ودعم مباشر على مدار الساعة.
      </p>

      <div className="heroButtons">

        <a
          href="https://t.me/bt5ab87"
          target="_blank"
          rel="noopener noreferrer"
          className="telegramBtn"
        >
          📢 القناة العامة
        </a>

        <a
          href="https://u3.shortink.io/register?utm_campaign=834148&utm_source=affiliate&utm_medium=sr&a=tBfMDGJdo90ACQ&ac=sahin&code=50START"
          target="_blank"
          rel="noopener noreferrer"
          className="pocketBtn"
        >
          📈 Pocket Option
        </a>

        <a
          href="https://broker-qx.pro/sign-up/?lid=1692319"
          target="_blank"
          rel="noopener noreferrer"
          className="quotexBtn"
        >
          💹 Quotex
        </a>

      </div>

    </section>
  );
}