<?php

namespace App\Core;

class Router
{
    private array $routes = [];


//updated for Middleware support

    // public function get(
    //     string $uri,
    //     callable|array $action
    // ): void {

    //     $this->addRoute(
    //         'GET',
    //         $uri,
    //         $action
    //     );
    // }

    // public function post(
    //     string $uri,
    //     callable|array $action
    // ): void {

    //     $this->addRoute(
    //         'POST',
    //         $uri,
    //         $action
    //     );
    // }

    // public function put(
    //     string $uri,
    //     callable|array $action
    // ): void {

    //     $this->addRoute(
    //         'PUT',
    //         $uri,
    //         $action
    //     );
    // }

    // public function delete(
    //     string $uri,
    //     callable|array $action
    // ): void {

    //     $this->addRoute(
    //         'DELETE',
    //         $uri,
    //         $action
    //     );
    // }


    

    // private function addRoute(
    //     string $method,
    //     string $uri,
    //     callable|array $action
    // ): void {

    //     $this->routes[] = [
    //         'method' => $method,
    //         'uri' => $uri,
    //         'action' => $action
    //     ];
    // }
    public function get(
        string $uri,
        callable|array $action,
        array $middlewares = []
    ): void {

        $this->addRoute(
            'GET',
            $uri,
            $action,
            $middlewares
        );
    }

    public function post(
        string $uri,
        callable|array $action,
        array $middlewares = []
    ): void {

        $this->addRoute(
            'POST',
            $uri,
            $action,
            $middlewares
        );
    }
    public function put(
        string $uri,
        callable|array $action,
        array $middlewares = []
    ): void {

        $this->addRoute(
            'PUT',
            $uri,
            $action,
            $middlewares
        );
    }

    public function delete(
        string $uri,
        callable|array $action,
        array $middlewares = []
    ): void {

        $this->addRoute(
            'DELETE',
            $uri,
            $action,
            $middlewares
        );
    }



    private function addRoute(
        string $method,
        string $uri,
        callable|array $action,
        array $middlewares = []
    ): void {

        $this->routes[] = [
            'method' => $method,
            'uri' => $uri,
            'action' => $action,
            'middlewares' => $middlewares
        ];
    }


    private function runMiddlewares(
        array $middlewares
    ): void {

        foreach ($middlewares as $middleware) {

            (new $middleware)->handle();
        }
    }


    private function matchRoute(
        string $route,
        string $uri
    ): array|false {

        $pattern = preg_replace(
            '/\{[a-zA-Z_]+\}/',
            '([0-9]+)',
            $route
        );

        $pattern =
            '#^' . $pattern . '$#';

        if (
            preg_match(
                $pattern,
                $uri,
                $matches
            )
        ) {

            array_shift($matches);

            return $matches;
        }

        return false;
    }


    public function dispatch(Request $request): void
    {
        $method = $request->method();
        $uri    = $request->uri();

        //  var_dump($request->method());
        // var_dump($request->uri());

        // var_dump($this->routes);

        // die();
        

        
        
        foreach ($this->routes as $route) {

            // echo '<pre>';
            //     var_dump([
            //     'REQUEST_METHOD' => $method,
            //     'REQUEST_URI'    => $uri,
            //     'ROUTE_METHOD'   => $route['method'],
            //     'ROUTE_URI'      => $route['uri'],
            //     'METHOD_MATCH'   => $route['method'] === $method,
            //     'URI_MATCH'      => $route['uri'] === $uri,
            //     ]);
            // echo '</pre>';

            
            if ($route['method'] !== $method) {
                continue;
            }

            $params = $this->matchRoute($route['uri'], $uri);

            if ($params !== false) {
                // 1. تنفيذ الميدلويرز قبل الأكشن
                if (!empty($route['middlewares'])) {
                    foreach ($route['middlewares'] as $middlewareClass) {
                        (new $middlewareClass)->handle();
                    }
                }

                // 2. تنفيذ الأكشن
                $action = $route['action'];

                if (is_callable($action)) {
                    call_user_func($action);
                    return;
                }

                if (is_array($action) && count($action) === 2) {
                    [$controller, $method] = $action;
                    $instance = new $controller();
                    // تمرير Request كأول وسيط، ثم متغيرات المسار إن وجدت
                    call_user_func_array([$instance, $method], array_merge([$request], $params));
                    return;
                }
            }
        }


        Response::error('Route Not Found', 404);
    }


    
}