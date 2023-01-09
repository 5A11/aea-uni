import { Badge } from "./constants";

function getBadge(badge) {
  switch (badge) {
    case Badge.Grandmaster: {
      return "assets/badge/Grand_Master_I.svg";
    }
    case Badge.Master: {
      return "assets/badge/Master_I.svg";
    }
    case Badge.Gold: {
      return "assets/badge/Gold_I.svg";
    }
    case Badge.Silver: {
      return "assets/badge/Silver_I.svg";
    }
    case Badge.Bronze: {
      return "assets/badge/Bronze_I.svg";
    }
  }
}

export { getBadge };
