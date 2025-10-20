import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ApexAxisChartSeries, ChartComponent } from 'ng-apexcharts';
export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  legend: ApexLegend;
};
@Component({
  selector: 'app-root',
  imports: [ChartComponent,FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('estadisticas');
    public chartOptions: Partial<ChartOptions>| any;
  public selectedSystems: string[] = ["Windows%", "Linux%", "macOS%"];
  public startYear: number = 2001;
  public endYear: number = 2024;

  private data = {
    years: Array.from({ length: 24 }, (_, i) => 2001 + i),
    "Windows%": [97, 96, 95, 94, 92, 90, 89, 87, 85, 83, 80, 78, 75, 73, 70, 68, 65, 63, 61, 60, 59, 58, 57, 56],
    "Linux%": [1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 7, 8, 8, 9, 9, 10, 11, 12, 13, 14, 15],
    "macOS%": [2, 3, 4, 5, 7, 8, 9, 10, 12, 13, 15, 17, 19, 20, 22, 24, 26, 28, 29, 29, 29, 29, 29, 29],
  };

  constructor() {
    this.chartOptions = {
      series: this.getSeries(),
      chart: {
        type: "line",
        height: 400,
        toolbar: {
          show: true,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        width: 3,
      },
      title: {
        text: "Evolución del uso de sistemas operativos (2001–2024)",
        align: "center",
      },
      xaxis: {
        categories: this.data.years,
        title: { text: "Año" },
      },
      legend: {
        position: "top",
      },
    };
  }

  UpdatedateRange() {
    const startIndex = this.data.years.indexOf(this.startYear);
    const endIndex = this.data.years.indexOf(this.endYear) + 1;

    this.chartOptions.xaxis.categories = this.data.years.slice(startIndex, endIndex);

    this.chartOptions.series = this.selectedSystems.map((os) => ({
      name: os,
      data: this.data[os as keyof typeof this.data].slice(startIndex, endIndex) as number[],
    }));
  }
  // Actualiza las series según los sistemas seleccionados
  updateChart(os?:any  ) {

    this.selectedSystems.includes(os)
      ? this.selectedSystems = this.selectedSystems.filter((item) => item !== os)
      : this.selectedSystems.push(os);
    this.chartOptions.series = this.getSeries();
  }

  // Genera las series 
  private getSeries(): ApexAxisChartSeries {
    return this.selectedSystems.map((os) => ({
      name: os,
      data: this.data[os as keyof typeof this.data] as number[],
    }));
  }
}
