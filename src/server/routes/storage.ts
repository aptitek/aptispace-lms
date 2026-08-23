import { Hono } from 'hono'
import type { Env, AppVariables } from '../types'
import type { ApiResponse } from '../../shared/types'

export const storageRouter = new Hono<{ Bindings: Env; Variables: AppVariables }>()

// Upload image to Cloudflare R2
storageRouter.post('/upload', async (c) => {
  try {
    const contentType = c.req.header('content-type') || ''
    let fileBuffer: ArrayBuffer
    let mimeType = 'image/png'
    let filename = `avatar-${Date.now()}-${crypto.randomUUID().slice(0, 8)}.png`

    if (contentType.includes('multipart/form-data')) {
      const body = await c.req.parseBody()
      const file = body['file']

      if (file instanceof File) {
        fileBuffer = await file.arrayBuffer()
        mimeType = file.type || 'image/png'
        const ext = file.name.split('.').pop() || 'png'
        filename = `avatar-${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`
      } else {
        return c.json<ApiResponse>({ success: false, error: 'No file provided in form data' }, 400)
      }
    } else {
      // JSON payload: base64 or URL
      const body = await c.req.json<{ base64?: string; mimeType?: string; url?: string }>()

      if (body.url) {
        // Return URL directly or proxy
        return c.json<ApiResponse<{ url: string }>>({
          success: true,
          data: { url: body.url },
          timestamp: new Date().toISOString()
        })
      }

      if (body.base64) {
        const base64Data = body.base64.replace(/^data:image\/\w+;base64,/, '')
        const binaryString = atob(base64Data)
        const bytes = new Uint8Array(binaryString.length)
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i)
        }
        fileBuffer = bytes.buffer
        mimeType = body.mimeType || 'image/png'
      } else {
        return c.json<ApiResponse>({ success: false, error: 'Missing base64 or URL payload' }, 400)
      }
    }

    const key = `avatars/${filename}`

    // Store in Cloudflare R2 if bound
    if (c.env?.STORAGE) {
      await c.env.STORAGE.put(key, fileBuffer, {
        httpMetadata: {
          contentType: mimeType,
          cacheControl: 'public, max-age=31536000'
        }
      })
    }

    // Return the accessible URL
    const fileUrl = `/api/storage/file/${key}`

    return c.json<ApiResponse<{ url: string; key: string }>>({
      success: true,
      data: {
        url: fileUrl,
        key
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to upload image'
    return c.json<ApiResponse>({ success: false, error: errorMsg }, 500)
  }
})

// Retrieve image from Cloudflare R2
storageRouter.get('/file/:key{.+}', async (c) => {
  const key = c.req.param('key')

  if (!c.env?.STORAGE) {
    return c.text('R2 storage not configured', 404)
  }

  const object = await c.env.STORAGE.get(key)
  if (!object) {
    return c.text('File not found', 404)
  }

  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set('etag', object.httpEtag)
  headers.set('Cache-Control', 'public, max-age=31536000')

  return new Response(object.body, { headers })
})

// Delete image from Cloudflare R2 by path param
storageRouter.delete('/file/:key{.+}', async (c) => {
  try {
    const key = c.req.param('key')
    if (c.env?.STORAGE && key) {
      await c.env.STORAGE.delete(key)
    }
    return c.json<ApiResponse<{ deleted: boolean; key: string }>>({
      success: true,
      data: { deleted: true, key },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to delete image'
    return c.json<ApiResponse>({ success: false, error: errorMsg }, 500)
  }
})

// Delete image from Cloudflare R2 by JSON payload (key or URL)
storageRouter.post('/delete', async (c) => {
  try {
    const body = await c.req.json<{ key?: string; url?: string }>()
    let key = body.key

    if (!key && body.url) {
      // Extract key from URL like '/api/storage/file/avatars/avatar-xxx.png'
      const match = body.url.match(/\/api\/storage\/file\/(.+)$/)
      if (match) {
        key = match[1]
      }
    }

    if (key && c.env?.STORAGE) {
      await c.env.STORAGE.delete(key)
    }

    return c.json<ApiResponse<{ deleted: boolean; key?: string }>>({
      success: true,
      data: { deleted: true, key },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Failed to delete image'
    return c.json<ApiResponse>({ success: false, error: errorMsg }, 500)
  }
})

