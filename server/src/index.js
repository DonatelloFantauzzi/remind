// 1. Importa l'app da app.js (ricorda l'estensione .js)
import app from "./app.js";
import config from "./config.js";
import { startWorker } from "./jobs/worker.js";
import { requeueStuckJobs } from "./jobs/jobs.queries.js";

const PORT = config.port;

const requeueIntervalMs = 60000;

// 3. Accendi l'app su quella porta
//    e quando è pronta stampa in console un messaggio con la porta
app.listen(PORT, async () => {
  console.log(`Server in ascolto alla porta n° ${PORT}`);

  try {
    await requeueStuckJobs();
  } catch (error) {
    console.error(error);
  }
  startWorker();

  setInterval(async () => {
    try {
      await requeueStuckJobs();
    } catch (error) {
      console.error(error);
    }
  }, requeueIntervalMs);
});
