import http from "k6/http";
import { check } from "k6";

const { BASE_URL, RATE = "10", DURATION = "30s", MAX_VUS = "200", P95_MS = "500" } = __ENV;
if (!BASE_URL) throw new Error("set BASE_URL");

export const options = {
  scenarios: {
    load: {
      executor: "constant-arrival-rate",
      rate: Number(RATE),
      timeUnit: "1s",
      duration: DURATION,
      preAllocatedVUs: Math.min(Number(RATE), Number(MAX_VUS)),
      maxVUs: Number(MAX_VUS),
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: [`p(95)<${P95_MS}`],
    checks: ["rate>0.99"],
    dropped_iterations: ["count==0"],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/`);
  check(res, { "status is 200": (r) => r.status === 200 });
}
