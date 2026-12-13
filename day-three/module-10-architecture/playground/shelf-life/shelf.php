<?php
// Dry-store use-by list, written for PHP 4.4 (2005).
// From this folder, on PHP 5.6 or older: php shelf.php
// each(), create_function(), and the PHP 4 constructor are gone in PHP 8.
// To play: change the date in the constructor, or a row in stock.csv.

class StockList {
    var $today;
    var $rows;

    // PHP 4 constructor: the method has the class's name. PHP 8 does not call it.
    function StockList($y, $m, $d) {
        $this->today = array($y, $m, $d);
        $this->rows = array();
    }

    function load($path) {
        $lines = file($path);
        reset($lines);
        while (list($i, $line) = each($lines)) {
            $line = trim($line);
            if ($i == 0 || $line == '') {
                continue;
            }
            $parts = explode(',', $line);
            $packed = $this->split_date($parts[2]);
            $use = $this->add_days($packed[0], $packed[1], $packed[2], (int) $parts[3]);
            if ($this->compare($use, $this->today) <= 0) {
                $over = $this->days_between($use, $this->today);
                $this->rows[] = array($parts[0], $parts[1], $this->fmt($use), $over);
            }
        }
        $by_sku = create_function('$a,$b', 'return strcmp($a[0], $b[0]);');
        usort($this->rows, $by_sku);
    }

    function split_date($text) {
        $parts = explode('/', $text);
        return array((int) $parts[2], (int) $parts[1], (int) $parts[0]);
    }

    function dim($y, $m) {
        $days = array(0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31);
        if ($m == 2 && $y % 4 == 0 && ($y % 100 != 0 || $y % 400 == 0)) {
            return 29;
        }
        return $days[$m];
    }

    function add_days($y, $m, $d, $n) {
        $d += $n;
        while ($d > $this->dim($y, $m)) {
            $d -= $this->dim($y, $m);
            $m += 1;
            if ($m > 12) {
                $m = 1;
                $y += 1;
            }
        }
        return array($y, $m, $d);
    }

    function compare($a, $b) {
        if ($a[0] != $b[0]) {
            return ($a[0] < $b[0]) ? -1 : 1;
        }
        if ($a[1] != $b[1]) {
            return ($a[1] < $b[1]) ? -1 : 1;
        }
        if ($a[2] != $b[2]) {
            return ($a[2] < $b[2]) ? -1 : 1;
        }
        return 0;
    }

    function days_between($from, $to) {
        $n = 0;
        $y = $from[0];
        $m = $from[1];
        $d = $from[2];
        while ($this->compare(array($y, $m, $d), $to) < 0) {
            $n += 1;
            $d += 1;
            if ($d > $this->dim($y, $m)) {
                $d = 1;
                $m += 1;
                if ($m > 12) {
                    $m = 1;
                    $y += 1;
                }
            }
        }
        return $n;
    }

    function fmt($date) {
        return sprintf('%02d/%02d/%04d', $date[2], $date[1], $date[0]);
    }
}

// Morning of 13 December 2026, written into the program. Not the day you run it.
$list = new StockList(2026, 12, 13);
$list->load(dirname(__FILE__) . '/stock.csv');

echo "sku,name,use_by,days_over\n";
reset($list->rows);
while (list($i, $row) = each($list->rows)) {
    echo $row[0] . ',' . $row[1] . ',' . $row[2] . ',' . $row[3] . "\n";
}
