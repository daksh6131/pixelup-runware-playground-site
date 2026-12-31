import { buildBlockForm, getBuildTransferables } from "./dissect";
import type {
  TBlockFormBuildRequest,
  TBlockFormBuildResponse,
} from "./buildBlockFormAsync";

self.onmessage = (event: MessageEvent<TBlockFormBuildRequest>) => {
  const { id, settings } = event.data;
  try {
    const build = buildBlockForm(settings);
    const response: TBlockFormBuildResponse = { id, build };
    self.postMessage(response, { transfer: getBuildTransferables(build) });
  } catch (error) {
    const response: TBlockFormBuildResponse = {
      id,
      error: error instanceof Error ? error.message : String(error),
    };
    self.postMessage(response);
  }
};
