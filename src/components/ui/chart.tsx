"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

// ---------------- Context ----------------
const ChartContext = React.createContext<any>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }
  return context
}

// ---------------- Container ----------------
const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { config: Record<string, any> }
>(({ config, children, ...props }, ref) => {
  return (
    <ChartContext.Provider value={{ config }}>
      <div ref={ref} {...props}>
        {/* ✅ ResponsiveContainer needs width + height */}
        <RechartsPrimitive.ResponsiveContainer width="100%" height="100%">
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
})
ChartContainer.displayName = "ChartContainer"

// ---------------- Tooltip ----------------
const ChartTooltip = RechartsPrimitive.Tooltip

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.Tooltip> & { config?: Record<string, any> }
>(({ payload, config }, ref) => {
  if (!payload?.length) return null
  return (
    <div ref={ref} className="rounded border bg-white p-2 text-xs shadow">
      {payload.map((item, i) => (
        <div key={i}>
          {config?.[item.dataKey]?.label || item.name}: {item.value}
        </div>
      ))}
    </div>
  )
})
ChartTooltipContent.displayName = "ChartTooltipContent"

// ---------------- Legend ----------------
const ChartLegend = RechartsPrimitive.Legend

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { payload?: any; config?: Record<string, any> }
>(({ payload, config }, ref) => {
  if (!payload?.length) return null
  return (
    <div ref={ref} className="flex gap-2">
      {payload.map((item: any, i: number) => (
        <span key={i}>
          <span
            style={{ backgroundColor: item.color }}
            className="inline-block h-2 w-2 rounded-sm"
          />{" "}
          {config?.[item.dataKey]?.label || item.value}
        </span>
      ))}
    </div>
  )
})
ChartLegendContent.displayName = "ChartLegendContent"

// ---------------- Exports ----------------
export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
}