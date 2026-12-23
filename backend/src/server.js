import app from './app.js';
import { config } from './config.js';

app.listen(config.port, () => {
  console.log(`SkillPilot Day 11 API running at http://localhost:${config.port}`);
  console.log(`Demo login user: ${config.staticUser.username}`);
});
