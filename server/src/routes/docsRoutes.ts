import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';

const router = Router();
let spec: Record<string, unknown> | null;
try {
  spec = YAML.load(path.resolve(process.cwd(), 'openapi.yaml'));
} catch (error) {
  console.warn('OpenAPI spec could not be loaded, using fallback metadata.', error);
  spec = {
    openapi: '3.0.3',
    info: {
      title: 'Knowledge Objects Platform API',
      version: '1.0.0'
    }
  };
}

router.use('/', swaggerUi.serve, swaggerUi.setup(spec || undefined));

export default router;
