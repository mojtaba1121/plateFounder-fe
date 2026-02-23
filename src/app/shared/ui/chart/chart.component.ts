import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, SimpleChanges, ViewChild } from '@angular/core';
import * as echarts from 'echarts';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.css'
})
export class ChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() options: echarts.EChartsOption = {};
  @Input() height = 280;
  @Input() state: UiState = 'default';
  @Input() rtl = false;
  @Input() variant: 'default' | 'compact' = 'default';

  @ViewChild('chartRef', { static: true }) chartRef!: ElementRef<HTMLDivElement>;

  chartInstance?: echarts.ECharts;
  readonly stateClasses = stateClasses;

  ngAfterViewInit(): void {
    this.chartInstance = echarts.init(this.chartRef.nativeElement);
    this.applyOptions();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.chartInstance && (changes['options'] || changes['rtl'])) {
      this.applyOptions();
    }
  }

  ngOnDestroy(): void {
    this.chartInstance?.dispose();
  }

  private applyOptions(): void {
    if (!this.chartInstance) return;
    const base: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      textStyle: { color: 'var(--text)' },
      tooltip: { trigger: 'axis', confine: true, position: this.rtl ? 'left' : 'right' },
      grid: { left: this.rtl ? 24 : 56, right: this.rtl ? 56 : 24, top: 24, bottom: 24 }
    };
    this.chartInstance.setOption({ ...base, ...this.options }, true);
    this.chartInstance.resize();
  }
}
