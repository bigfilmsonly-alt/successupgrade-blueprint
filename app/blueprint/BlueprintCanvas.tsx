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
  Section,
  SectionColor,
} from './data'

// =============================================================================
// LAYOUT CONSTANTS
// =============================================================================
const CANVAS_WIDTH = 2400          // total width of the blueprint canvas
const SECTION_GUTTER = 30           // gap between sections horizontally
const BAND_GUTTER = 100             // gap between bands vertically
const BAND_HEADER_HEIGHT = 80       // space for the band title above sections
const PADDING_X = 24                // inner left/right padding
const PADDING_Y_TOP = 50            // space below title for content to start
const TITLE_BLOCK = 56              // height of the section title row
const LINE_HEIGHT = 22              // approx height per text line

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

// Calculate how tall a section needs to be based on its content
function calculateSectionHeight(section: Section): number {
  const lineCount = section.items.length
  return PADDING_Y_TOP + (lineCount * LINE_HEIGHT) + 40 // bottom padding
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
        y: -180,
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
        y: -110,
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
    // -------------------------------------------------------------------------
    let currentY = 0

    rows.forEach((row, rowIndex) => {
      // BAND TITLE (the section header above each row)
      if (row.bandTitle) {
        editor.createShapes([
          {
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
          },
        ])
        currentY += BAND_HEADER_HEIGHT
      }

      // -- SECTIONS WITHIN THIS BAND -----------------------------------------
      // Calculate tallest section in this row so the band has uniform height
      const sectionHeights = row.sections.map(calculateSectionHeight)
      const rowHeight = Math.max(...sectionHeights)

      // Track horizontal position as we place sections left-to-right
      let currentX = 0

      row.sections.forEach((section) => {
        const span = section.span || 1
        const width = columnWidth(span)

        // Draw the section frame (rectangle)
        const frameId = createShapeId(`frame-${section.id}`)
        editor.createShapes([
          {
            id: frameId,
            type: 'geo',
            x: currentX,
            y: currentY,
            props: {
              geo: 'rectangle',
              w: width,
              h: rowHeight,
              color: colorMap[section.color] as any,
              fill: 'semi',
              dash: 'solid',
              size: 'm',
            },
          },
        ])

        // Section title (inside frame, top)
        editor.createShapes([
          {
            id: createShapeId(`title-${section.id}`),
            type: 'text',
            x: currentX + PADDING_X,
            y: currentY + 14,
            props: {
              richText: toRichText(section.title),
              size: 'l',
              color: 'white',
              font: 'sans',
              w: width - PADDING_X * 2,
              autoSize: false,
              textAlign: 'start',
            },
          },
        ])

        // Section items (below title)
        const itemsText = section.items.join('\n')
        editor.createShapes([
          {
            id: createShapeId(`items-${section.id}`),
            type: 'text',
            x: currentX + PADDING_X,
            y: currentY + TITLE_BLOCK,
            props: {
              richText: toRichText(itemsText),
              size: 's',
              color: 'white',
              font: 'sans',
              w: width - PADDING_X * 2,
              autoSize: false,
              textAlign: 'start',
            },
          },
        ])

        // Advance the X cursor for the next section in this row
        currentX += width + SECTION_GUTTER
      })

      // Advance the Y cursor for the next row (band) below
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
