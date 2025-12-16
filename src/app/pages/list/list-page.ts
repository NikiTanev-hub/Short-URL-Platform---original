import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="list-page">
      <div class="list-container">
        <h1>List of Items</h1>
        <p>Here are all the items created in the system:</p>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Base</th>
              <th>Short</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of items">
              <td>{{ item.id }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.base }}</td>
              <td>{{ item.short }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .list-page {
      display: flex;
      justify-content: center; /* horizontal center */
      align-items: center;     /* vertical center */
      min-height: calc(100vh - 140px); /* space for header + footer */
      padding: 40px;
      background: linear-gradient(135deg, #00d6bc, #009688);
    }

    .list-container {
      background-color: #f0f8ff;
      padding: 50px;
      border-radius: 20px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      max-width: 800px;
      width: 100%;
      text-align: center;
    }

    h1 {
      color: #1e90ff;
      margin-bottom: 10px;
      font-size: 32px;
    }

    p {
      color: #333;
      margin-bottom: 20px;
      font-size: 18px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background-color: #ffffff;
      font-size: 16px;
    }

    th, td {
      padding: 12px;
      border: 1px solid #ccc;
    }

    thead tr {
      background-color: #1e90ff;
      color: white;
    }

    tbody tr:hover {
      background-color: #e0f7fa;
    }
  `]
})
export class ListPage {
  items = [
    { id: 1, name: 'aaa', base: 'llll', short: 'ssss'},
    { id: 2, name: 'bbb', base: 'llll', short: 'ssss'},
    { id: 3, name: 'ccc', base: 'llll', short: 'ssss'},
    { id: 4, name: 'ddd', base: 'llll', short: 'ssss'}
  ];
}
