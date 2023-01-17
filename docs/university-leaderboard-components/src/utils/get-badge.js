import { Badge } from "../constants";

function getBadge(badge) {
  switch (badge.toLowerCase()) {
    case Badge.Grandmaster.toLowerCase(): {
      return "assets/badge/grandmaster.svg";
    }
    case Badge.Master.toLowerCase(): {
      return "assets/badge/master.svg";
    }
    case Badge.Gold.toLowerCase(): {
      return "assets/badge/gold.svg";
    }
    case Badge.Silver.toLowerCase(): {
      return "assets/badge/silver.svg";
    }
    case Badge.Bronze.toLowerCase(): {
      return "assets/badge/bronze.svg";
    }
    default: {
      return "";
    }
  }
}

export { getBadge };
