import { Badge } from "./constants";
import Grandmaster from "../../assets/badge/Grand Master_I.svg";
import Master from "../../assets/badge/Master_I.svg";
import Gold from "../../assets/badge/Gold_I.svg";
import Silver from "../../assets/badge/Silver_I.svg";
import Bronze from "../../assets/badge/Bronze_I.svg";

function getBadge(badge) {
  switch (badge) {
    case Badge.Grandmaster: {
      return Grandmaster;
    }
    case Badge.Master: {
      return Master;
    }
    case Badge.Gold: {
      return Gold;
    }
    case Badge.Silver: {
      return Silver;
    }
    case Badge.Bronze: {
      return Bronze;
    }
  }
}

export { getBadge };
