'use client'

import dynamic from 'next/dynamic'
import { useCallback } from 'react'
import {
  Editor,
  Tldraw,
  createShapeId,
  toRichText,
} from 'tldraw'
import 'tldraw/tldraw.css'
import {
  rows,
  BLUEPRINT_TITLE,
  BLUEPRINT_SUBTITLE,
  SectionColor,
} from './data'

// =============================================================================
// LAYOUT CONSTANTS
// =============================================================================
const CANVAS_WIDTH = 2400          // total width of the blueprint canvas
const SECTION_GUTTER = 32           // gap between sections horizontally
const BAND_GUTTER = 120             // gap between bands vertically
const BAND_HEADER_HEIGHT = 90       // space for the band title above sections
const PADDING_X = 28                // inner left/right padding of a section
const TITLE_TO_ITEMS = 16           // gap between section title and items
const SECTION_TOP = 22              // gap from frame top to title
const SECTION_BOTTOM = 28           // gap from items bottom to frame bottom

// Map our color names to tldraw's color tokens
const colorMap: Record<SectionColor, string> = {
  blue: 'blue',
  green: 'green',
  orange: 'orange',
  red: 'red',
  violet: 'violet',
  yellow: 'yellow',
  grey: 'grey',
  white: 'white',
}

// Calculate column width for a 4-column grid
function columnWidth(span: number): number {
  const totalGutter = SECTION_GUTTER * 3
  const baseColumnWidth = (CANVAS_WIDTH - totalGutter) / 4
  return baseColumnWidth * span + SECTION_GUTTER * (span - 1)
}

function BlueprintCanvas() {
  const handleMount = useCallback((editor: Editor) => {
    // Switch to dark mode
    editor.user.updateUserPreferences({ colorScheme: 'dark' })

    // -------------------------------------------------------------------------
    // TITLE BLOCK (above everything)
    // -------------------------------------------------------------------------
    editor.createShapes([
      {
        id: createShapeId('blueprint-title'),
        type: 'text',
        x: 0,
        y: -200,
        props: {
          richText: toRichText(BLUEPRINT_TITLE),
          size: 'xl',
          color: 'white',
          font: 'sans',
          w: CANVAS_WIDTH,
          autoSize: false,
          textAlign: 'middle',
        },
      },
      {
        id: createShapeId('blueprint-subtitle'),
        type: 'text',
        x: 0,
        y: -120,
        props: {
          richText: toRichText(BLUEPRINT_SUBTITLE),
          size: 'm',
          color: 'yellow',
          font: 'sans',
          w: CANVAS_WIDTH,
          autoSize: false,
          textAlign: 'middle',
        },
      },
    ])

    // -------------------------------------------------------------------------
    // RENDER EACH BAND (vertically stacked)
    // Strategy: TWO-PASS layout
    //   Pass 1: Create all text shapes with fixed widths but let height grow
    //           (autoSize stays false because tldraw needs `w`, but we use
    //           `getShapePageBounds()` AFTER creation to read the rendered
    //           height — which accounts for actual text wrapping).
    //   Pass 2: Create the frame rectangles sized to the measured text.
    // -------------------------------------------------------------------------
    let currentY = 0

    rows.forEach((row, rowIndex) => {
      // BAND TITLE
      if (row.bandTitle) {
        editor.createShape({
          id: createShapeId(`band-title-${rowIndex}`),
          type: 'text',
          x: 0,
          y: currentY,
          props: {
            richText: toRichText(row.bandTitle),
            size: 'l',
            color: 'yellow',
            font: 'sans',
            w: CANVAS_WIDTH,
            autoSize: false,
            textAlign: 'start',
          },
        })
        currentY += BAND_HEADER_HEIGHT
      }

      // ----- PASS 1: Create title + items text for every section in this row
      // We need to do this before drawing frames so we can measure heights.
      // -----------------------------------------------------------------------
      type PlacedText = {
        section: typeof row.sections[number]
        x: number
        width: number
        titleId: ReturnType<typeof createShapeId>
        itemsId: ReturnType<typeof createShapeId>
      }
      const placed: PlacedText[] = []

      let currentX = 0
      row.sections.forEach((section) => {
        const span = section.span || 1
        const width = columnWidth(span)
        const titleId = createShapeId(`title-${section.id}`)
        const itemsId = createShapeId(`items-${section.id}`)

        // Section title
        editor.createShape({
          id: titleId,
          type: 'text',
          x: currentX + PADDING_X,
          y: currentY + SECTION_TOP,
          props: {
            richText: toRichText(section.title),
            size: 'l',
            color: 'white',
            font: 'sans',
            w: width - PADDING_X * 2,
            autoSize: false,
            textAlign: 'start',
          },
        })

        // We don't position items text yet — we need the title's measured
        // height first. We'll create items in a sec.
        placed.push({ section, x: currentX, width, titleId, itemsId })
        currentX += width + SECTION_GUTTER
      })

      // Read each title's actual height, then place items text below it
      // -----------------------------------------------------------------------
      const titleHeights: number[] = []
      placed.forEach((p) => {
        const titleBounds = editor.getShapePageBounds(p.titleId)
        const h = titleBounds ? titleBounds.height : 32
        titleHeights.push(h)
      })

      placed.forEach((p, i) => {
        const titleH = titleHeights[i]
        const itemsY = currentY + SECTION_TOP + titleH + TITLE_TO_ITEMS

        editor.createShape({
          id: p.itemsId,
          type: 'text',
          x: p.x + PADDING_X,
          y: itemsY,
          props: {
            richText: toRichText(p.section.items.join('\n')),
            size: 's',
            color: 'white',
            font: 'sans',
            w: p.width - PADDING_X * 2,
            autoSize: false,
            textAlign: 'start',
          },
        })
      })

      // ----- PASS 2: Measure final section heights, find tallest, draw frames
      // -----------------------------------------------------------------------
      const sectionHeights = placed.map((p, i) => {
        const titleH = titleHeights[i]
        const itemsBounds = editor.getShapePageBounds(p.itemsId)
        const itemsH = itemsBounds ? itemsBounds.height : 100
        return SECTION_TOP + titleH + TITLE_TO_ITEMS + itemsH + SECTION_BOTTOM
      })

      // Use the tallest section as the band height for visual alignment
      const rowHeight = Math.max(...sectionHeights)

      // Draw frames BEHIND the text (created last → on top in z-order;
      // we'll send them to back so text shows over them).
      const frameIds: ReturnType<typeof createShapeId>[] = []
      placed.forEach((p) => {
        const frameId = createShapeId(`frame-${p.section.id}`)
        frameIds.push(frameId)
        editor.createShape({
          id: frameId,
          type: 'geo',
          x: p.x,
          y: currentY,
          props: {
            geo: 'rectangle',
            w: p.width,
            h: rowHeight,
            color: colorMap[p.section.color] as any,
            fill: 'semi',
            dash: 'solid',
            size: 'm',
          },
        })
      })

      // Push frames behind their text so they don't cover the labels
      editor.sendToBack(frameIds)

      // Advance Y for the next band, leaving a comfortable gutter
      currentY += rowHeight + BAND_GUTTER
    })

    // Zoom to fit the entire blueprint
    editor.zoomToFit({ animation: { duration: 600 } })
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#101011' }}>
      <Tldraw onMount={handleMount} />
    </div>
  )
}

// tldraw needs client-side rendering
export default dynamic(() => Promise.resolve(BlueprintCanvas), { ssr: false })
