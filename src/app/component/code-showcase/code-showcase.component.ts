import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CodeSnippet {
  id: string;
  title: string;
  category: string;
  language: string;
  description: string;
  code: string;
}

@Component({
  selector: 'app-code-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './code-showcase.component.html',
  styleUrl: './code-showcase.component.css'
})
export class CodeShowcaseComponent {
  activeSnippetId = 'rxjs-service';
  copied = false;

  snippets: CodeSnippet[] = [
    {
      id: 'rxjs-service',
      title: 'Angular Signal & RxJS State Store',
      category: 'Angular 19 / Frontend',
      language: 'typescript',
      description: 'Reactive state management with Angular Signals, RxJS operators, and HTTP caching.',
      code: `import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, catchError, shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ProductsStateService {
  private productsSignal = signal<Product[]>([]);
  public readonly isLoading = signal<boolean>(false);
  
  // Computed Signal for instant UI calculations
  public readonly totalProducts = computed(() => this.productsSignal().length);
  public readonly featuredProducts = computed(() => 
    this.productsSignal().filter(p => p.isFeatured)
  );

  constructor(private http: HttpClient) {}

  fetchProducts() {
    this.isLoading.set(true);
    return this.http.get<Product[]>('/api/v1/products').pipe(
      tap(data => {
        this.productsSignal.set(data);
        this.isLoading.set(false);
      }),
      shareReplay(1)
    );
  }
}`
    },
    {
      id: 'jwt-auth',
      title: 'Node.js JWT & Role Middleware',
      category: 'Node.js / Express',
      language: 'typescript',
      description: 'Enterprise REST authentication middleware with JWT verification & role authorization.',
      code: `import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authorizeRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ status: 'fail', message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string; role: string };
      if (!roles.includes(decoded.role)) {
        return res.status(403).json({ status: 'forbidden', message: 'Access Denied' });
      }
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ status: 'fail', message: 'Token Expired or Invalid' });
    }
  };
};`
    },
    {
      id: 'mongo-pipeline',
      title: 'MongoDB Aggregation Pipeline',
      category: 'Database / MongoDB',
      language: 'javascript',
      description: 'High-performance analytics aggregation pipe with lookup, grouping, and statistical metrics.',
      code: `const getExecutiveAnalyticsPipeline = async () => {
  return await OrderModel.aggregate([
    { $match: { status: 'COMPLETED', createdAt: { $gte: startOfMonth } } },
    {
      $group: {
        _id: '$category',
        totalRevenue: { $sum: '$grandTotal' },
        totalOrders: { $sum: 1 },
        avgOrderValue: { $avg: '$grandTotal' }
      }
    },
    { $sort: { totalRevenue: -1 } },
    { $limit: 10 },
    {
      $project: {
        category: '$_id',
        totalRevenue: { $round: ['$totalRevenue', 2] },
        avgOrderValue: { $round: ['$avgOrderValue', 2] },
        totalOrders: 1
      }
    }
  ]);
};`
    }
  ];

  get activeSnippet(): CodeSnippet {
    return this.snippets.find(s => s.id === this.activeSnippetId) || this.snippets[0];
  }

  selectSnippet(id: string) {
    this.activeSnippetId = id;
  }

  copyCode() {
    navigator.clipboard.writeText(this.activeSnippet.code);
    this.copied = true;
    setTimeout(() => {
      this.copied = false;
    }, 2000);
  }
}
